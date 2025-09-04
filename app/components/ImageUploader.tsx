'use client';

import { useCallback, useState } from 'react';
import { cn } from '../lib/utils';

interface ImageUploaderProps {
  onUpload: (file: File) => void;
  uploading?: boolean;
  variant?: 'default' | 'dragDrop';
}

export function ImageUploader({ 
  onUpload, 
  uploading = false, 
  variant = 'dragDrop' 
}: ImageUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  }, []);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    onUpload(file);
  };

  if (variant === 'default') {
    return (
      <div className="space-y-4">
        <input
          type="file"
          accept="image/*"
          onChange={handleChange}
          disabled={uploading}
          className="input"
        />
        {preview && (
          <div className="mt-4">
            <img 
              src={preview} 
              alt="Preview" 
              className="max-w-full h-48 object-cover rounded-lg border border-border"
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div
        className={cn(
          "relative border-2 border-dashed rounded-lg p-8 transition-colors",
          dragActive ? "border-primary bg-primary/5" : "border-border",
          uploading ? "opacity-50 pointer-events-none" : "cursor-pointer hover:border-primary/50"
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-upload')?.click()}
      >
        <input
          id="file-upload"
          type="file"
          accept="image/*"
          onChange={handleChange}
          disabled={uploading}
          className="hidden"
        />
        
        <div className="text-center">
          {uploading ? (
            <div className="space-y-2">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-text-secondary">Processing...</p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center mx-auto">
                <svg className="w-6 h-6 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <p className="text-text font-medium">Drop your product image here</p>
              <p className="text-text-secondary text-sm">or click to browse</p>
            </div>
          )}
        </div>
      </div>

      {preview && (
        <div className="animate-slide-up">
          <img 
            src={preview} 
            alt="Preview" 
            className="max-w-full h-48 object-cover rounded-lg border border-border mx-auto"
          />
        </div>
      )}
    </div>
  );
}
