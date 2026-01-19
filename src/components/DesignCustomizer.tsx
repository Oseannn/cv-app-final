"use client";

import React from 'react';
import { useCV } from '@/lib/cvContext';
import { Palette, Type } from 'lucide-react';

export const DesignCustomizer = () => {
    const { cvData, dispatch } = useCV();

    const colors = [
        '#2563eb', // Blue
        '#0f766e', // Teal (Manon)
        '#7e22ce', // Purple
        '#be123c', // Rose
        '#1e293b', // Slate
        '#b45309', // Amber
        '#15803d', // Green
        '#000000', // Black
    ];

    const fonts = [
        { id: 'sans', name: 'Sans Serif' },
        { id: 'serif', name: 'Serif' },
        { id: 'mono', name: 'Monospace' },
        { id: 'poppins', name: 'Poppins' },
        { id: 'roboto', name: 'Roboto' },
        { id: 'lora', name: 'Lora' },
    ];

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 space-y-6">
            <div className="flex items-center gap-2 text-lg font-semibold text-slate-800 border-b border-slate-100 pb-2">
                <Palette className="w-5 h-5 text-purple-500" />
                <h3>Personnalisation</h3>
            </div>

            {/* Color Picker */}
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">Couleur principale</label>
                <div className="flex flex-wrap gap-3">
                    {colors.map((color) => (
                        <button
                            key={color}
                            onClick={() => dispatch({ type: 'UPDATE_DESIGN', payload: { themeColor: color } })}
                            className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${cvData.design.themeColor === color ? 'border-slate-800 scale-110 shadow-md' : 'border-transparent'
                                }`}
                            style={{ backgroundColor: color }}
                            aria-label={`Select color ${color}`}
                        />
                    ))}
                    <div className="relative group">
                        <input
                            type="color"
                            value={cvData.design.themeColor}
                            onChange={(e) => dispatch({ type: 'UPDATE_DESIGN', payload: { themeColor: e.target.value } })}
                            className="w-8 h-8 rounded-full overflow-hidden cursor-pointer border-0 p-0"
                        />
                        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs bg-black text-white px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap">
                            Custom
                        </span>
                    </div>
                </div>
            </div>

            {/* Font Picker */}
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
                    <Type className="w-4 h-4" /> Police d'écriture
                </label>
                <div className="grid grid-cols-2 gap-2">
                    {fonts.map((font) => (
                        <button
                            key={font.id}
                            onClick={() => dispatch({ type: 'UPDATE_DESIGN', payload: { fontFamily: font.id as any } })}
                            className={`px-3 py-2 rounded-md text-sm border transition-all ${cvData.design.fontFamily === font.id
                                    ? 'bg-slate-800 text-white border-slate-800'
                                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                                }`}
                            style={{ fontFamily: font.id === 'sans' ? 'sans-serif' : font.id }}
                        >
                            {font.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
