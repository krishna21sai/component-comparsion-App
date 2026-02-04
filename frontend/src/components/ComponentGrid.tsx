'use client';

import React from 'react';
import Link from 'next/link';
import { LayoutGrid, MousePointer2, Type, UserCircle, ToggleRight, AlertTriangle, CheckSquare } from 'lucide-react';

export function ComponentGrid() {
    const components = [
        {
            name: 'Card',
            description: 'Container for content and actions.',
            href: '/component/card',
            icon: <LayoutGrid className="h-5 w-5 text-blue-500" />
        },
        {
            name: 'Button',
            description: 'Interactive elements with variants.',
            href: '/component/button',
            icon: <MousePointer2 className="h-5 w-5 text-purple-500" />
        },
        {
            name: 'Input',
            description: 'Text fields for user input.',
            href: '/component/input',
            icon: <Type className="h-5 w-5 text-green-500" />
        },
        {
            name: 'Avatar',
            description: 'User identity representations.',
            href: '/component/avatar',
            icon: <UserCircle className="h-5 w-5 text-yellow-500" />
        },
        {
            name: 'Switch',
            description: 'Toggle control states.',
            href: '/component/switch',
            icon: <ToggleRight className="h-5 w-5 text-orange-500" />
        },
        {
            name: 'Alert',
            description: 'Notification and feedback.',
            href: '/component/alert',
            icon: <AlertTriangle className="h-5 w-5 text-red-500" />
        },
        {
            name: 'Checkbox',
            description: 'Selection controls.',
            href: '/component/checkbox',
            icon: <CheckSquare className="h-5 w-5 text-cyan-500" />
        }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full max-w-7xl">
            {components.map((comp) => (
                <Link key={comp.name} href={comp.href} className="group">
                    <div className="p-6 h-full rounded-[1.5rem] bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/60 text-slate-900 dark:text-slate-100 hover:border-blue-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl backdrop-blur-sm relative overflow-hidden flex flex-col">
                        <div className="absolute -top-12 -right-12 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors" />

                        <div className="h-10 w-10 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/50 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300 shadow-sm">
                            {comp.icon}
                        </div>

                        <h3 className="text-xl font-bold group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors uppercase tracking-tighter italic">{comp.name}</h3>
                        <p className="text-slate-600 dark:text-slate-400 mt-2 leading-relaxed font-light text-sm">{comp.description}</p>

                        <div className="mt-6 flex items-center text-[10px] font-black text-blue-500 uppercase tracking-[0.2em] group-hover:translate-x-1 transition-all duration-300">
                            Explore
                            <span className="ml-2 font-mono text-base">→</span>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
}
