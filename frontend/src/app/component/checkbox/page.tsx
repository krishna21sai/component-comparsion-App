'use client';

import React, { useState } from 'react';
import { ArrowLeft, Sparkles, Code, Eye } from 'lucide-react';
import Link from 'next/link';
import { ShadcnCheckbox } from '@/components/ShadcnLibrary';
import { MaterialUICheckbox } from '@/components/MuiLibrary';
import { AntDCheckbox } from '@/components/AntDLibrary';
import { ChakraCheckbox } from '@/components/ChakraLibrary';
import { CodeBlock } from '@/components/CodeBlock';


export default function CheckboxPage() {
    const [viewMode, setViewMode] = useState<'ui' | 'code'>('ui');
    const [shadcnCode, setShadcnCode] = useState('');
    const [muiCode, setMuiCode] = useState('');
    const [antdCode, setAntdCode] = useState('');
    const [chakraCode, setChakraCode] = useState('');

    React.useEffect(() => {
        const fetchCode = async (library: string, setCode: (code: string) => void) => {
            try {
                const res = await fetch(`http://localhost:5001/api/code?library=${library}&component=Checkbox`);
                const data = await res.json();
                if (data.code) setCode(data.code);
            } catch (error) {
                console.error(`Failed to fetch ${library} code`, error);
            }
        };

        fetchCode('Shadcn', setShadcnCode);
        fetchCode('Mui', setMuiCode);
        fetchCode('AntD', setAntdCode);
        fetchCode('Chakra', setChakraCode);
    }, []);

    return (
        <div className="max-w-7xl mx-auto min-h-screen flex flex-col py-6 px-4 items-center justify-center">
            <div className="w-full max-w-5xl flex justify-between mb-8 items-center">
                <Link href="/component" className="inline-flex items-center text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group">
                    <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Library
                </Link>

                <div className="flex bg-slate-100 dark:bg-slate-900/50 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
                    <button
                        onClick={() => setViewMode('ui')}
                        className={`flex items-center px-4 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'ui' ? 'bg-white dark:bg-blue-600 text-blue-600 dark:text-white shadow-sm dark:shadow-lg' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
                    >
                        <Eye className="w-4 h-4 mr-2" />
                        UI View
                    </button>
                    <button
                        onClick={() => setViewMode('code')}
                        className={`flex items-center px-4 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'code' ? 'bg-white dark:bg-blue-600 text-blue-600 dark:text-white shadow-sm dark:shadow-lg' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
                    >
                        <Code className="w-4 h-4 mr-2" />
                        Code View
                    </button>
                </div>
            </div>

            <div className="text-center mb-16 flex flex-col items-center">
                <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2 uppercase italic font-serif">
                    Checkbox Comparison
                </h1>
                <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-4" />
                <p className="text-slate-600 dark:text-slate-400 max-w-md">
                    Selection controls.
                </p>
            </div>

            <div className="w-full max-w-full flex gap-8 overflow-x-auto pb-12 px-4 snap-x snap-mandatory custom-scrollbar">
                {/* Shadcn */}
                <div className="flex flex-col items-center w-full min-w-[350px] md:min-w-[450px] max-w-[500px] flex-shrink-0 snap-center">
                    <div className="mb-8 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-blue-600 dark:text-blue-400 text-[11px] font-black uppercase tracking-[0.2em] shadow-lg">
                        <Sparkles className="h-3.5 w-3.5" />
                        Shadcn UI
                    </div>
                    <div className="w-full">
                        {viewMode === 'ui' ? (
                            <div className="w-full min-h-[350px] h-auto flex justify-center p-12 rounded-[2.5rem] bg-slate-100 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-800/50 backdrop-blur-md relative overflow-hidden items-center">
                                <ShadcnCheckbox />
                            </div>
                        ) : (
                            <CodeBlock code={shadcnCode || '// Loading...'} className="h-[350px]" />
                        )}
                    </div>
                </div>

                {/* MUI */}
                <div className="flex flex-col items-center w-full min-w-[350px] md:min-w-[450px] max-w-[500px] flex-shrink-0 snap-center">
                    <div className="mb-8 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-purple-600 dark:text-purple-400 text-[11px] font-black uppercase tracking-[0.2em] shadow-lg">
                        <Sparkles className="h-3.5 w-3.5" />
                        Material UI
                    </div>
                    <div className="w-full">
                        {viewMode === 'ui' ? (
                            <div className="w-full min-h-[350px] h-auto flex justify-center p-12 rounded-[2.5rem] bg-slate-100 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-800/50 backdrop-blur-md relative overflow-hidden items-center">
                                <MaterialUICheckbox />
                            </div>
                        ) : (
                            <CodeBlock code={muiCode || '// Loading...'} className="h-[350px]" />
                        )}
                    </div>
                </div>

                {/* AntD */}
                <div className="flex flex-col items-center w-full min-w-[350px] md:min-w-[450px] max-w-[500px] flex-shrink-0 snap-center">
                    <div className="mb-8 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sky-600 dark:text-sky-400 text-[11px] font-black uppercase tracking-[0.2em] shadow-lg">
                        <Sparkles className="h-3.5 w-3.5" />
                        Ant Design
                    </div>
                    <div className="w-full">
                        {viewMode === 'ui' ? (
                            <div className="w-full min-h-[350px] h-auto flex justify-center p-12 rounded-[2.5rem] bg-slate-100 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-800/50 backdrop-blur-md relative overflow-hidden items-center">
                                <AntDCheckbox />
                            </div>
                        ) : (
                            <CodeBlock code={antdCode || '// Loading...'} className="h-[350px]" />
                        )}
                    </div>
                </div>

                {/* Chakra */}
                <div className="flex flex-col items-center w-full min-w-[350px] md:min-w-[450px] max-w-[500px] flex-shrink-0 snap-center">
                    <div className="mb-8 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-teal-600 dark:text-teal-400 text-[11px] font-black uppercase tracking-[0.2em] shadow-lg">
                        <Sparkles className="h-3.5 w-3.5" />
                        Chakra UI
                    </div>
                    <div className="w-full">
                        {viewMode === 'ui' ? (
                            <div className="w-full min-h-[350px] h-auto flex justify-center p-12 rounded-[2.5rem] bg-slate-100 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-800/50 backdrop-blur-md relative overflow-hidden items-center">
                                <ChakraCheckbox />
                            </div>
                        ) : (
                            <CodeBlock code={chakraCode || '// Loading...'} className="h-[350px]" />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
