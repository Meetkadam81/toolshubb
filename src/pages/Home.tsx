import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { TOOLS } from '../constants';
import * as Icons from 'lucide-react';

export const Home = () => {
  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Hero Section */}
      <section className="py-20 px-4 text-center bg-white border-b border-zinc-200">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-zinc-900 mb-6 tracking-tight">
            All the tools you need in <span className="text-indigo-600">one place</span>.
          </h1>
          <p className="text-xl text-zinc-600 mb-10">
            Free, fast, and secure online tools for images, PDFs, videos, and more. No registration required.
          </p>
        </motion.div>
      </section>

      {/* Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {TOOLS.map((tool, index) => {
            const IconComponent = (Icons as any)[tool.icon];
            return (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={tool.path}
                  className="group block p-8 bg-white rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all"
                >
                  <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                    <IconComponent className="w-6 h-6 text-indigo-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-zinc-500 leading-relaxed">
                    {tool.description}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-indigo-600 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icons.Zap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Lightning Fast</h3>
              <p className="text-indigo-100">Most tools process your files locally in your browser for maximum speed.</p>
            </div>
            <div>
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icons.ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Secure & Private</h3>
              <p className="text-indigo-100">Your files never leave your computer for most operations. Privacy is our priority.</p>
            </div>
            <div>
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icons.Layout className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Easy to Use</h3>
              <p className="text-indigo-100">Simple, intuitive interface designed for the best user experience.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
