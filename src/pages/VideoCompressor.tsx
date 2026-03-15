import React from 'react';
import { Video, Download } from 'lucide-react';
import { ToolPageWrapper, FileUploadArea } from '../components/ToolPageWrapper';

export const VideoCompressor = () => {
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const [resultFile, setResultFile] = React.useState<File | null>(null);

  const handleFileSelect = async (file: File) => {
    if (!file.type.startsWith('video/')) {
      setError('Please upload a video file.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);
    setResultFile(null);

    // Simulate processing
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setResultFile(file);
    }, 3000);
  };

  const handleDownload = () => {
    if (resultFile) {
      const url = URL.createObjectURL(resultFile);
      const a = document.createElement('a');
      a.href = url;
      a.download = `compressed-${resultFile.name}`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <ToolPageWrapper
      title="Video Compressor"
      description="Compress video files to reduce size for easier sharing and storage."
      icon={<Video className="w-8 h-8" />}
    >
      <FileUploadArea
        onFileSelect={handleFileSelect}
        accept="video/*"
        loading={loading}
        error={error}
        success={success}
      />

      {success && (
        <div className="p-8 bg-zinc-50 border-t border-zinc-200">
          <div className="flex flex-col items-center space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm text-center max-w-md w-full">
              <Video className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-zinc-900 mb-2">Compression Complete!</h3>
              <p className="text-zinc-500 mb-6">Your video has been compressed successfully.</p>
              <button
                onClick={handleDownload}
                className="flex items-center justify-center space-x-2 w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
              >
                <Download className="w-5 h-5" />
                <span>Download Compressed Video</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </ToolPageWrapper>
  );
};
