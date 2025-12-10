'use client';

import React, { useState, useRef, ChangeEvent } from 'react';
import Image from 'next/image';
import { Button } from './Button';
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onUploadComplete: (url: string) => void;
  accept?: string;
  maxSize?: number;
  className?: string;
  label?: string;
  initialImage?: string;
}

export default function FileUpload({
  onUploadComplete,
  accept = 'image/*',
  maxSize = 5 * 1024 * 1024,
  className,
  label = 'Upload Image',
  initialImage,
}: FileUploadProps) {
  const [preview, setPreview] = useState<string | null>(initialImage || null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > maxSize) {
      setError(`File size must be less than ${maxSize / 1024 / 1024}MB`);
      return;
    }

    if (accept && !file.type.match(accept.replace('*', '.*'))) {
      setError('Invalid file type. Please upload an image.');
      return;
    }

    setError(null);
    setUploading(true);

    try {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);

      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch('/api/v1/uploads/image', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Upload failed');
      }

      if (data.success && data.data?.url) {
        onUploadComplete(data.data.url);
      } else {
        throw new Error('Upload failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
      setPreview(null);
    } finally {
      setUploading(false);
    }
  };

  const removeFile = () => {
    setPreview(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onUploadComplete('');
  };

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label className="block text-sm font-medium text-gray-300 mb-2">
          {label}
        </label>
      )}

      <input
        type="file"
        accept={accept}
        onChange={handleFileSelect}
        ref={fileInputRef}
        className="hidden"
        id="file-upload"
        disabled={uploading}
      />

      {preview ? (
        <div className="relative rounded-xl overflow-hidden group">
          <div className="aspect-video relative">
            <Image
              src={preview}
              alt="Preview"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          {!uploading && (
            <button
              type="button"
              onClick={removeFile}
              className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          )}
        </div>
      ) : (
        <label htmlFor="file-upload">
          <div className="border-2 border-dashed border-dark-700 rounded-xl p-8 text-center cursor-pointer hover:border-primary-500/50 transition-colors">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-dark-800 mb-4">
              {uploading ? (
                <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
              ) : (
                <ImageIcon className="w-8 h-8 text-gray-500" />
              )}
            </div>
            <p className="text-gray-400 mb-2">
              {uploading ? 'Uploading...' : 'Click to upload or drag & drop'}
            </p>
            <p className="text-sm text-gray-500">
              PNG, JPG, GIF up to {maxSize / 1024 / 1024}MB
            </p>
          </div>
        </label>
      )}

      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}

      {!preview && !uploading && (
        <Button
          type="button"
          variant="outline"
          className="w-full mt-4"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="w-4 h-4 mr-2" />
          Choose File
        </Button>
      )}
    </div>
  );
}
