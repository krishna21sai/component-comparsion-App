'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Component, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ModeToggle } from "@/components/ModeToggle";

export function Sidebar() {
    const pathname = usePathname();

    const navItems = [
        { name: 'Home', href: '/', icon: Home },
        { name: 'Component', href: '/component', icon: Component },
    ];

    return (
        <div className="w-64 h-full bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-colors duration-300">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800">
                <h1 className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="text-blue-600">UI</span>
                    COMPARE
                </h1>
            </div>
            <nav className="flex-1 space-y-1 px-4 py-6">
                {navItems.map((item) => {
                    const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

                    return (
                        <div key={item.name}>
                            <Link
                                href={item.href}
                                className={cn(
                                    "flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-slate-800 text-blue-400"
                                        : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-100"
                                )}
                            >
                                <item.icon className="mr-3 h-5 w-5" />
                                {item.name}
                            </Link>

                            {/* Sub-menu for Component */}
                            {item.name === 'Component' && isActive && (
                                <div className="mt-1 space-y-1">
                                    {[
                                        { name: 'Card', href: '/component/card' },
                                        { name: 'Button', href: '/component/button' },
                                        { name: 'Input', href: '/component/input' },
                                        { name: 'Avatar', href: '/component/avatar' },
                                        { name: 'Switch', href: '/component/switch' },
                                        { name: 'Alert', href: '/component/alert' },
                                        { name: 'Checkbox', href: '/component/checkbox' },
                                    ].map((subItem) => {
                                        const isSubActive = pathname === subItem.href;
                                        return (
                                            <Link
                                                key={subItem.name}
                                                href={subItem.href}
                                                className={cn(
                                                    "block rounded-lg py-2 pl-11 pr-3 text-sm font-medium transition-colors",
                                                    isSubActive
                                                        ? "bg-blue-50 dark:bg-slate-800/50 text-blue-600 dark:text-blue-400"
                                                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/30 hover:text-slate-900 dark:hover:text-slate-200"
                                                )}
                                            >
                                                {subItem.name}
                                            </Link>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}
            </nav>
            <div className="border-t border-slate-800 p-4">
                <div className="rounded-lg bg-slate-800/50 p-3 text-xs text-slate-500">
                    Logged in as <span className="text-slate-300">User</span>
                </div>
            </div>
            {/* Footer / Toggle */}
            <div className="p-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Appearance</span>
                <ModeToggle />
            </div>
        </div>
    );
}
