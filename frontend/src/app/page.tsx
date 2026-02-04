'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, Palette, Box, Layers, Zap } from 'lucide-react';
import { ComponentGrid } from '@/components/ComponentGrid';

export default function Home() {
  const libraries = [
    { name: 'Shadcn UI', icon: <Box className="h-6 w-6 text-slate-900 dark:text-slate-100" />, color: 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm' },
    { name: 'Material UI', icon: <Layers className="h-6 w-6 text-blue-600" />, color: 'bg-blue-50 dark:bg-blue-600/10 border-blue-200 dark:border-blue-600/20' },
    { name: 'Ant Design', icon: <Box className="h-6 w-6 text-red-500" />, color: 'bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20' },
    { name: 'Chakra UI', icon: <Zap className="h-6 w-6 text-teal-500" />, color: 'bg-teal-50 dark:bg-teal-500/10 border-teal-200 dark:border-teal-500/20' },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-12">
      {/* Hero Section */}
      <div className="space-y-6 max-w-4xl text-center mb-24">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Welcome to <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Component Comparison App</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 font-light leading-relaxed max-w-2xl mx-auto">
          The ultimate environment for exploring, comparing, and mastering modern UI components.
        </p>

        <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/component">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-xl shadow-xl shadow-blue-500/20 transition-all group">
              Start Comparing
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Component Libraries Section */}
      <div className="w-full max-w-5xl mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Component Libraries Used</h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 dark:text-slate-400">Comparing the best React UI frameworks.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
          {libraries.map((lib) => (
            <div key={lib.name} className={`flex flex-col items-center gap-4 p-8 rounded-2xl border ${lib.color} backdrop-blur-sm hover:scale-105 transition-transform duration-300 w-full max-w-xs shadow-md`}>
              <div className="p-4 rounded-xl bg-white/50 dark:bg-black/20">
                {lib.icon}
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-slate-100">{lib.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Component Showcase Section */}
      <div className="w-full max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">My Components</h2>
          <div className="h-1 w-16 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 dark:text-slate-400">Explore usage across different libraries.</p>
        </div>

        <ComponentGrid />
      </div>

    </div>
  );
}
