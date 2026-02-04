'use client';

import React from 'react';
import { ComponentGrid } from '@/components/ComponentGrid';
import { Sparkles } from 'lucide-react';

export default function ComponentListPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-12 px-4 bg-background">
            <div className="text-center mb-16 space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-bold uppercase tracking-widest shadow-lg shadow-blue-500/5">
                    <Sparkles className="w-4 h-4" />
                    Component Library
                </div>
                <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-slate-900 dark:text-white">
                    Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-500">Components</span>
                </h1>
                <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto font-light leading-relaxed">
                    A curated collection of UI elements implemented across varying design systems. <br />
                    Select a component to compare implementations.
                </p>
            </div>

            <ComponentGrid />
        </div>
    );
}
