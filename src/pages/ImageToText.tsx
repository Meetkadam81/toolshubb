import React from 'react';
import { ScanText, Copy, Download } from 'lucide-react';
import { ToolPageWrapper, FileUploadArea } from '../components/ToolPageWrapper';
import { createWorker } from 'tesseract.js';

export const ImageToText = () => {
  const [loading, setLoading] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [text, setText] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const handleFileSelect = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file.');
      return;
    }

    setLoading(true);
    setError(null);
    setText(null);
    setProgress(0);

    try {
      const worker = await createWorker('eng', 1, {
        logger: m => {
          if (m.status === 'recognizing text') {
            setProgress(Math.round(m.progress * 100));
          }
        }
      });
      
      const { data: { text } } = await worker.recognize(file);
      await worker.terminate();
      
      setText(text);
    } catch (err) {
      console.error(err);
      setError('Failed to extract text. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (text) {
      navigator.clipboard.writeText(text);
      alert('Text copied to clipboard!');
    }
  };

  const downloadText = () => {
    if (text) {
      const blob = new Blob([text], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'extracted-text.txt';
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <ToolPageWrapper
      title="Image to Text (OCR)"
      description="Extract text from images using advanced Optical Character Recognition."
      icon={<ScanText className="w-8 h-8" />}
    >
      <FileUploadArea
        onFileSelect={handleFileSelect}
        accept="image/*"
        loading={loading}
        error={error}
        success={!!text}
      />

      {loading && (
        <div className="px-8 pb-8">
          <div className="w-full bg-zinc-100 rounded-full h-2.5">
            <div 
              className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-center text-sm text-zinc-500 mt-2">Extracting text... {progress}%</p>
        </div>
      )}

      {text && (
        <div className="p-8 bg-zinc-50 border-t border-zinc-200">
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-inner max-h-96 overflow-y-auto">
              <pre className="whitespace-pre-wrap text-zinc-800 font-sans text-sm leading-relaxed">
                {text}
              </pre>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={copyToClipboard}
                className="flex-1 flex items-center justify-center space-x-2 py-3 bg-zinc-800 text-white rounded-xl font-bold hover:bg-zinc-900 transition-colors"
              >
                <Copy className="w-5 h-5" />
                <span>Copy Text</span>
              </button>
              <button
                onClick={downloadText}
                className="flex-1 flex items-center justify-center space-x-2 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors"
              >
                <Download className="w-5 h-5" />
                <span>Download .txt</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </ToolPageWrapper>
  );
};
