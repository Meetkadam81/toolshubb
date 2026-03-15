import React from 'react';
import { Image as ImageIcon, Download } from 'lucide-react';
import { ToolPageWrapper, FileUploadArea } from '../components/ToolPageWrapper';
import imageCompression from 'browser-image-compression';

export const ImageCompressor = () => {
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<{ blob: Blob; url: string; originalSize: number; compressedSize: number } | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleFileSelect = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
      };

      const compressedFile = await imageCompression(file, options);
      const url = URL.createObjectURL(compressedFile);

      setResult({
        blob: compressedFile,
        url,
        originalSize: file.size,
        compressedSize: compressedFile.size,
      });
    } catch (err) {
      console.error(err);
      setError('Failed to compress image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <ToolPageWrapper
      title="Image Compressor"
      description="Reduce image file size without losing quality. Supports JPG, PNG, and WebP."
      icon={<ImageIcon className="w-8 h-8" />}
    >
      <FileUploadArea
        onFileSelect={handleFileSelect}
        accept="image/*"
        loading={loading}
        error={error}
        success={!!result}
      />

      {result && (
        <div className="p-8 bg-zinc-50 border-t border-zinc-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <img src={result.url} alt="Compressed" className="rounded-lg shadow-md max-h-64 mx-auto" />
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-xl border border-zinc-200">
                  <p className="text-xs text-zinc-500 uppercase font-bold mb-1">Original Size</p>
                  <p className="text-lg font-bold text-zinc-900">{formatSize(result.originalSize)}</p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-zinc-200">
                  <p className="text-xs text-zinc-500 uppercase font-bold mb-1">Compressed Size</p>
                  <p className="text-lg font-bold text-indigo-600">{formatSize(result.compressedSize)}</p>
                </div>
              </div>
              <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                <p className="text-sm text-green-700 font-medium">
                  Saved {Math.round((1 - result.compressedSize / result.originalSize) * 100)}% of file size!
                </p>
              </div>
              <a
                href={result.url}
                download="compressed-image.jpg"
                className="flex items-center justify-center space-x-2 w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
              >
                <Download className="w-5 h-5" />
                <span>Download Compressed Image</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </ToolPageWrapper>
  );
};
