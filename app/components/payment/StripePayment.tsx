/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Button } from '@/components/ui/Button';
import { paymentAPI } from '@/lib/api';
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { CreditCard, X, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ''
);

interface StripePaymentProps {
  bookingId: string;
  amount: number;
  onSuccess: () => void;
  onCancel: () => void;
}

const CheckoutForm = ({
  bookingId,
  amount,
  onSuccess,
  onCancel,
}: StripePaymentProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);

  useEffect(() => {
    const createPaymentIntent = async () => {
      try {
        const response = await paymentAPI.createPaymentIntent({
          bookingId,
        });

        if (response.data.success && response.data.data) {
          setClientSecret(response.data.data.clientSecret);
        } else {
          throw new Error('Failed to create payment intent');
        }
      } catch (err: any) {
        console.error('Failed to create payment intent:', err);
        setError(
          err.response?.data?.message || 'Payment initialization failed'
        );
        toast.error('Payment initialization failed');
      }
    };

    createPaymentIntent();
  }, [bookingId]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements || !clientSecret) {
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const result = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/payment/success?bookingId=${bookingId}`,
        },
        redirect: 'if_required',
      });

      if (result.error) {
        setError(result.error.message || 'Payment failed');
        toast.error(result.error.message || 'Payment failed');
      } else if (result.paymentIntent?.status === 'succeeded') {
        await paymentAPI.confirmPayment({
          paymentIntentId: result.paymentIntent.id,
          bookingId,
        });

        toast.success('Payment successful!');
        onSuccess();
      }
    } catch (err: any) {
      console.error('Payment error:', err);
      const errorMessage =
        err instanceof Error ? err.message : 'Payment failed';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (!clientSecret) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="mb-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Payment Details</h3>
          <div className="flex items-center gap-2 text-primary-400">
            <CreditCard className="w-5 h-5" />
            <span className="text-sm">Secure Payment</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400">Amount to pay:</span>
            <span className="text-2xl font-bold text-white">
              ${amount.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">
            Card Information
          </label>
          <div className="bg-dark-900 border border-dark-700 rounded-lg p-4">
            <PaymentElement />
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
          <div className="flex items-center gap-2 text-red-400">
            <X className="w-4 h-4" />
            <span className="text-sm">{error}</span>
          </div>
        </div>
      )}

      <div className="flex gap-3 pt-4">
        <Button
          type="submit"
          variant="primary"
          className="flex-1"
          loading={loading}
          disabled={!stripe || loading}
        >
          {loading ? 'Processing...' : `Pay $${amount.toFixed(2)}`}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
      </div>

      <div className="mt-4 text-xs text-gray-500">
        <p>
          Your payment is secured with Stripe. No card details are stored on our
          servers.
        </p>
      </div>
    </form>
  );
};

export default function StripePayment(props: StripePaymentProps) {
  const [options, setOptions] = useState<any>(null);

  useEffect(() => {
    const initStripe = async () => {
      const stripe = await stripePromise;
      if (stripe) {
        setOptions({
          mode: 'payment',
          amount: props.amount * 100,
          currency: 'usd',
          appearance: {
            theme: 'night',
            variables: {
              colorPrimary: '#8b5cf6',
              colorBackground: '#0f172a',
              colorText: '#f1f5f9',
              fontFamily: 'Inter, system-ui, sans-serif',
              borderRadius: '12px',
            },
          },
        });
      }
    };

    initStripe();
  }, [props.amount]);

  if (!options) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise} options={options}>
      <CheckoutForm {...props} />
    </Elements>
  );
}
