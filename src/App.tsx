import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from './components/Layout';
import { Home } from './pages/Home';
import { ImageCompressor } from './pages/ImageCompressor';
import { PdfToWord } from './pages/PdfToWord';
import { PdfCompressor } from './pages/PdfCompressor';
import { ImageToText } from './pages/ImageToText';
import { PngToJpg } from './pages/PngToJpg';
import { VideoCompressor } from './pages/VideoCompressor';
import { About, Contact, Privacy, Terms } from './pages/StaticPages';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans text-zinc-900">
        <Navbar />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/image-compressor" element={<ImageCompressor />} />
              <Route path="/pdf-to-word" element={<PdfToWord />} />
              <Route path="/pdf-compressor" element={<PdfCompressor />} />
              <Route path="/image-to-text" element={<ImageToText />} />
              <Route path="/png-to-jpg" element={<PngToJpg />} />
              <Route path="/video-compressor" element={<VideoCompressor />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
