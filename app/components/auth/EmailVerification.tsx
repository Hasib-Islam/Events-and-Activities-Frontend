'use client';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CheckCircle, Mail } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

interface EmailVerificationProps {
  email: string;
  onVerified: () => void;
}

export default function EmailVerification({
  email,
  onVerified,
}: EmailVerificationProps) {
  const [verificationCode, setVerificationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [resent, setResent] = useState(false);
  const [verified, setVerified] = useState(false);

  const verifyEmail = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/v1/auth/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: verificationCode }),
      });

      if (response.ok) {
        setVerified(true);
        onVerified();
        toast.success('Email verified successfully!');
      } else {
        throw new Error('Invalid verification code');
      }
    } catch (error) {
      toast.error('Invalid verification code');
    } finally {
      setLoading(false);
    }
  };

  const resendCode = async () => {
    try {
      setLoading(true);
      await fetch('/api/v1/auth/resend-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setResent(true);
      toast.success('Verification code resent!');
    } catch (error) {
      toast.error('Failed to resend code');
    } finally {
      setLoading(false);
    }
  };

  if (verified) {
    return (
      <div className="text-center p-8">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-white mb-2">
          Email Verified!
        </h3>
        <p className="text-gray-400">
          Your email has been verified successfully.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Mail className="w-8 h-8 text-primary-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">
          Verify Your Email
        </h2>
        <p className="text-gray-400">
          We sent a verification code to{' '}
          <span className="text-white">{email}</span>
        </p>
      </div>

      <div className="space-y-4">
        <Input
          label="Verification Code"
          placeholder="Enter 6-digit code"
          value={verificationCode}
          onChange={(e) => setVerificationCode(e.target.value)}
          maxLength={6}
        />

        <Button
          variant="primary"
          fullWidth
          loading={loading}
          onClick={verifyEmail}
          disabled={verificationCode.length !== 6}
        >
          Verify Email
        </Button>

        <div className="text-center">
          <button
            type="button"
            onClick={resendCode}
            disabled={resent || loading}
            className="text-sm text-primary-400 hover:text-primary-300 disabled:opacity-50"
          >
            {resent ? 'Code resent!' : "Didn't receive code? Resend"}
          </button>
        </div>
      </div>
    </div>
  );
}
