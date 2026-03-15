import React from 'react';
import { FileText, Download } from 'lucide-react';
import { ToolPageWrapper, FileUploadArea } from '../components/ToolPageWrapper';
import * as pdfjs from 'pdfjs-dist';
import { Document, Packer, Paragraph, TextRun } from 'docx';
import { saveAs } from 'file-saver';

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export const PdfToWord = () => {
  const [loading, setLoading] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [success, setSuccess] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [resultBlob, setResultBlob] = React.useState<Blob | null>(null);

  const handleFileSelect = async (file: File) => {
    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);
    setProgress(0);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
      const numPages = pdf.numPages;
      const extractedText: string[] = [];

      for (let i = 1; i <= numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item: any) => item.str).join(' ');
        extractedText.push(pageText);
        setProgress(Math.round((i / numPages) * 100));
      }

      // Create Word document
      const doc = new Document({
        sections: [{
          properties: {},
          children: extractedText.map(text => new Paragraph({
            children: [new TextRun(text)],
          })),
        }],
      });

      const blob = await Packer.toBlob(doc);
      setResultBlob(blob);
      setSuccess(true);
    } catch (err) {
      console.error(err);
      setError('Failed to convert PDF. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (resultBlob) {
      saveAs(resultBlob, 'converted-document.docx');
    }
  };

  return (
    <ToolPageWrapper
      title="PDF to Word Converter"
      description="Convert your PDF files into editable Word documents (.docx) easily."
      icon={<FileText className="w-8 h-8" />}
    >
      <FileUploadArea
        onFileSelect={handleFileSelect}
        accept="application/pdf"
        loading={loading}
        error={error}
        success={success}
      />

      {loading && (
        <div className="px-8 pb-8">
          <div className="w-full bg-zinc-100 rounded-full h-2.5">
            <div 
              className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-center text-sm text-zinc-500 mt-2">Converting PDF... {progress}%</p>
        </div>
      )}

      {success && (
        <div className="p-8 bg-zinc-50 border-t border-zinc-200">
          <div className="flex flex-col items-center space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm text-center max-w-md w-full">
              <FileText className="w-16 h-16 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-zinc-900 mb-2">Conversion Complete!</h3>
              <p className="text-zinc-500 mb-6">Your PDF has been converted to a Word document.</p>
              <button
                onClick={handleDownload}
                className="flex items-center justify-center space-x-2 w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
              >
                <Download className="w-5 h-5" />
                <span>Download Word Document</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </ToolPageWrapper>
  );
};
