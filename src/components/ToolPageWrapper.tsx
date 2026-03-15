import React from 'react';
import { Upload, Download, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ToolPageWrapperProps {
  title: string;
  description: string;
  children: React.ReactNode;
  icon: React.ReactNode;
}

export const ToolPageWrapper: React.FC<ToolPageWrapperProps> = ({ title, description, children, icon }) => {
  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-2xl text-white mb-6 shadow-lg shadow-indigo-200">
            {icon}
          </div>
          <h1 className="text-4xl font-bold text-zinc-900 mb-4">{title}</h1>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">{description}</p>
        </div>

        <div className="bg-white rounded-3xl border border-zinc-200 shadow-xl overflow-hidden">
          {children}
        </div>

        {/* SEO Content Section */}
        <div className="mt-16 prose prose-zinc max-w-none">
          <h2 className="text-2xl font-bold text-zinc-900 mb-4">How to use {title}</h2>
          <p className="text-zinc-600 mb-6">
            Our {title} is designed to be as simple as possible. Just upload your file, wait for the processing to complete, and download your result. All processing is done securely.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
              <h3 className="text-lg font-semibold mb-2">1. Upload</h3>
              <p className="text-sm text-zinc-500">Click the upload area or drag and drop your file to get started.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
              <h3 className="text-lg font-semibold mb-2">2. Process</h3>
              <p className="text-sm text-zinc-500">Our tool will automatically process your file using advanced algorithms.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
              <h3 className="text-lg font-semibold mb-2">3. Download</h3>
              <p className="text-sm text-zinc-500">Once finished, click the download button to save your processed file.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm">
              <h3 className="text-lg font-semibold mb-2">4. Privacy</h3>
              <p className="text-sm text-zinc-500">Your files are processed in your browser and never stored on our servers.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const FileUploadArea: React.FC<{
  onFileSelect: (file: File) => void;
  accept?: string;
  loading?: boolean;
  error?: string | null;
  success?: boolean;
  maxSizeMB?: number;
}> = ({ onFileSelect, accept, loading, error: externalError, success, maxSizeMB = 100 }) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [internalError, setInternalError] = React.useState<string | null>(null);

  const error = externalError || internalError;

  const validateFile = (file: File): boolean => {
    setInternalError(null);

    // Block executable files
    const blockedExtensions = ['.exe', '.bat', '.cmd', '.sh', '.msi', '.com', '.scr', '.vbs', '.js', '.ts'];
    const fileName = file.name.toLowerCase();
    if (blockedExtensions.some(ext => fileName.endsWith(ext))) {
      setInternalError('Executable or script files are not allowed for security reasons.');
      return false;
    }

    // Check file size
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setInternalError(`File is too large. Maximum size allowed is ${maxSizeMB}MB.`);
      return false;
    }

    // Check format if accept is provided
    if (accept) {
      const acceptedTypes = accept.split(',').map(t => t.trim());
      const fileType = file.type;
      const fileExtension = `.${fileName.split('.').pop()}`;
      
      const isAccepted = acceptedTypes.some(type => {
        if (type.startsWith('.')) return fileExtension === type;
        if (type.endsWith('/*')) return fileType.startsWith(type.replace('/*', ''));
        return fileType === type;
      });

      if (!isAccepted) {
        setInternalError(`Invalid file format. Accepted formats: ${accept}`);
        return false;
      }
    }

    return true;
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && validateFile(file)) {
      onFileSelect(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && validateFile(file)) {
      onFileSelect(file);
    }
  };

  return (
    <div className="p-8">
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => !loading && fileInputRef.current?.click()}
        className={`
          relative border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer
          ${loading ? 'bg-zinc-50 border-zinc-200 cursor-not-allowed' : 'hover:border-indigo-400 hover:bg-indigo-50/30 border-zinc-300'}
          ${error ? 'border-red-300 bg-red-50' : ''}
          ${success ? 'border-green-300 bg-green-50' : ''}
        `}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept={accept}
          className="hidden"
        />

        <div className="flex flex-col items-center">
          {loading ? (
            <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
          ) : success ? (
            <CheckCircle2 className="w-12 h-12 text-green-600 mb-4" />
          ) : error ? (
            <AlertCircle className="w-12 h-12 text-red-600 mb-4" />
          ) : (
            <Upload className="w-12 h-12 text-zinc-400 mb-4" />
          )}

          <h3 className="text-lg font-semibold text-zinc-900 mb-1">
            {loading ? 'Processing...' : success ? 'Success!' : 'Select a file to upload'}
          </h3>
          <p className="text-zinc-500">
            {loading ? 'Please wait while we process your file' : 'Drag and drop or click to browse'}
          </p>
          {error && <p className="mt-2 text-sm text-red-600 font-medium">{error}</p>}
        </div>
      </div>
    </div>
  );
};
