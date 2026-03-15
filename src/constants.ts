export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  path: string;
  category: 'image' | 'pdf' | 'video' | 'text';
}

export const TOOLS: Tool[] = [
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    description: 'Compress JPG, PNG, and WebP images while maintaining quality.',
    icon: 'Image',
    path: '/image-compressor',
    category: 'image'
  },
  {
    id: 'pdf-to-word',
    name: 'PDF to Word',
    description: 'Convert your PDF documents into editable Word files.',
    icon: 'FileText',
    path: '/pdf-to-word',
    category: 'pdf'
  },
  {
    id: 'pdf-compressor',
    name: 'PDF Compressor',
    description: 'Reduce the file size of your PDF documents.',
    icon: 'FileArchive',
    path: '/pdf-compressor',
    category: 'pdf'
  },
  {
    id: 'image-to-text',
    name: 'Image to Text (OCR)',
    description: 'Extract text from images using optical character recognition.',
    icon: 'ScanText',
    path: '/image-to-text',
    category: 'text'
  },
  {
    id: 'png-to-jpg',
    name: 'PNG to JPG',
    description: 'Convert PNG images to JPG format easily.',
    icon: 'RefreshCw',
    path: '/png-to-jpg',
    category: 'image'
  },
  {
    id: 'video-compressor',
    name: 'Video Compressor',
    description: 'Compress video files to reduce size for sharing.',
    icon: 'Video',
    path: '/video-compressor',
    category: 'video'
  }
];
