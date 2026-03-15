import React from 'react';

export const StaticPage: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  return (
    <div className="min-h-screen bg-zinc-50 py-20 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-zinc-200 shadow-xl p-8 md:p-12">
        <h1 className="text-4xl font-bold text-zinc-900 mb-8">{title}</h1>
        <div className="prose prose-zinc max-w-none text-zinc-600 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
};

export const About = () => (
  <StaticPage title="About ToolHub">
    <p>ToolHub is your one-stop destination for all online file processing needs. We believe that powerful tools should be accessible to everyone, for free, without the need for complex software installations.</p>
    <h2>Our Mission</h2>
    <p>Our mission is to simplify digital tasks by providing high-quality, fast, and secure online tools. Whether you need to compress an image, convert a PDF, or extract text from a photo, ToolHub is here to help.</p>
    <h2>Open Source & Public Domain</h2>
    <p>ToolHub is a copyright-free platform. All our features, tools, and content are released under the CC0 1.0 Universal (Public Domain Dedication). You are free to copy, modify, and distribute our work without asking for permission.</p>
    <h2>Privacy First</h2>
    <p>We take your privacy seriously. Most of our tools process files directly in your browser, meaning your data never even reaches our servers. For tools that require server-side processing, we ensure that files are deleted immediately after the task is complete.</p>
  </StaticPage>
);

export const Contact = () => (
  <StaticPage title="Contact Us">
    <p>Have questions, suggestions, or feedback? We'd love to hear from you!</p>
    <div className="mt-8 space-y-6">
      <div>
        <h3 className="text-lg font-bold text-zinc-900">Email Support</h3>
        <p>toolshubbusiness@gmail.com</p>
      </div>
      <div>
        <h3 className="text-lg font-bold text-zinc-900">Phone Support</h3>
        <p>+91 9136810212</p>
      </div>
      <div>
        <h3 className="text-lg font-bold text-zinc-900">Business Inquiries</h3>
        <p>toolshubbusiness@gmail.com</p>
      </div>
      <div className="pt-8">
        <form className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1">Name</label>
            <input type="text" className="w-full px-4 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" placeholder="Your name" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1">Email</label>
            <input type="email" className="w-full px-4 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" placeholder="your@email.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1">Message</label>
            <textarea className="w-full px-4 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none h-32" placeholder="How can we help?"></textarea>
          </div>
          <button className="w-full py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-colors">
            Send Message
          </button>
        </form>
      </div>
    </div>
  </StaticPage>
);

export const Privacy = () => (
  <StaticPage title="Privacy Policy">
    <p>Last updated: March 14, 2026</p>
    <h2>1. Information We Collect</h2>
    <p>ToolHub does not require registration. We do not collect personal information unless you voluntarily provide it via our contact form.</p>
    <h2>2. File Processing</h2>
    <p>Most file processing is performed locally in your web browser. Files processed this way are never uploaded to our servers. For tools requiring server-side processing, files are stored temporarily and deleted automatically after processing.</p>
    <h2>3. Cookies</h2>
    <p>We use essential cookies to ensure the website functions correctly and to analyze basic traffic patterns via anonymous analytics.</p>
  </StaticPage>
);

export const Terms = () => (
  <StaticPage title="Terms & Conditions">
    <p>By using ToolHub, you agree to the following terms:</p>
    <h2>1. Use of Service</h2>
    <p>ToolHub is a public domain service. It is provided "as is" without any warranties. You use the service at your own risk. All tools and features are free to use for any purpose, including commercial use.</p>
    <h2>2. Prohibited Content</h2>
    <p>While the platform is copyright-free, users must not upload illegal or harmful files to this website. You are responsible for the content you process using our tools.</p>
    <h2>3. Ownership of Output</h2>
    <p>You retain full ownership of any files you process. ToolHub claims no rights over your uploaded or processed data.</p>
    <h2>4. Limitation of Liability</h2>
    <p>ToolHub shall not be liable for any data loss or damages resulting from the use of our tools.</p>
  </StaticPage>
);
