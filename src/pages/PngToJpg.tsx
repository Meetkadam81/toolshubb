import React from 'react';
import { RefreshCw, Download } from 'lucide-react';
import { ToolPageWrapper, FileUploadArea } from '../components/ToolPageWrapper';

export const PngToJpg = () => {
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<{ url: string; name: string } | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleFileSelect = async (file: File) => {
    if (file.type !== 'image/png') {
      setError('Please upload a PNG image.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const img = new Image();
      const reader = new FileReader();

      reader.onload = (e) => {
        img.src = e.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          if (!ctx) throw new Error('Could not get canvas context');

          // Fill white background for JPG (since PNG might have transparency)
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);

          const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
          setResult({
            url: dataUrl,
            name: file.name.replace('.png', '.jpg'),
          });
          setLoading(false);
        };
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error(err);
      setError('Failed to convert image. Please try again.');
      setLoading(false);
    }
  };

  return (
    <ToolPageWrapper
      title="PNG to JPG Converter"
      description="Convert your PNG images to high-quality JPG format instantly."
      icon={<RefreshCw className="w-8 h-8" />}
    >
      <FileUploadArea
        onFileSelect={handleFileSelect}
        accept="image/png"
        loading={loading}
        error={error}
        success={!!result}
      />

      {result && (
        <div className="p-8 bg-zinc-50 border-t border-zinc-200">
          <div className="flex flex-col items-center space-y-6">
            <div className="relative group">
              <img src={result.url} alt="Converted" className="rounded-lg shadow-lg max-h-80" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                <p className="text-white font-medium">Preview (JPG)</p>
              </div>
            </div>
            <a
              href={result.url}
              download={result.name}
              className="flex items-center justify-center space-x-2 w-full max-w-md py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
            >
              <Download className="w-5 h-5" />
              <span>Download JPG Image</span>
            </a>
          </div>
        </div>
      )}
    </ToolPageWrapper>
  );
};
