"use client";

import React from 'react';
import { useCV } from '@/lib/cvContext';
import { TemplateType } from '@/lib/types';
import { Check, User, FileText, Palette, Layout, Award, Briefcase } from 'lucide-react';

const templates: { id: TemplateType; name: string; description: string; icon: React.ReactNode; color: string }[] = [
    {
        id: 'modern',
        name: 'Moderne',
        description: 'Design épuré. Idéal pour la tech.',
        icon: <User className="w-8 h-8" />,
        color: 'bg-blue-100 text-blue-600',
    },
    {
        id: 'classic',
        name: 'Classique',
        description: 'Format traditionnel. Sobre et élégant.',
        icon: <FileText className="w-8 h-8" />,
        color: 'bg-gray-100 text-gray-700',
    },
    {
        id: 'creative',
        name: 'Créatif',
        description: 'Couleurs vives, mise en page originale.',
        icon: <Palette className="w-8 h-8" />,
        color: 'bg-purple-100 text-purple-600',
    },
    {
        id: 'minimalist',
        name: 'Minimaliste',
        description: 'L\'essentiel uniquement.',
        icon: <Layout className="w-8 h-8" />,
        color: 'bg-emerald-100 text-emerald-700',
    },
    {
        id: 'professional',
        name: 'Professionnel',
        description: 'Structure latérale robuste. (Style Manon)',
        icon: <Award className="w-8 h-8" />,
        color: 'bg-teal-100 text-teal-700',
    },
    {
        id: 'executive',
        name: 'Exécutif',
        description: 'Timeline élégante et épurée. (Style Benjamin)',
        icon: <Briefcase className="w-8 h-8" />,
        color: 'bg-indigo-100 text-indigo-700',
    },
];

export const ModelSelector = ({ onNext }: { onNext: () => void }) => {
    const { cvData, dispatch } = useCV();

    const handleSelect = (id: TemplateType) => {
        dispatch({ type: 'SET_TEMPLATE', payload: id });
        // Also set default theme colors for new templates
        if (id === 'professional') {
            dispatch({ type: 'UPDATE_DESIGN', payload: { themeColor: '#0f766e' } }); // Teal
        } else if (id === 'executive') {
            dispatch({ type: 'UPDATE_DESIGN', payload: { themeColor: '#000000' } }); // Black
        }
        onNext();
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Choisissez votre modèle</h2>
                <p className="text-slate-600">Sélectionnez le design qui correspond le mieux à votre profil</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map((template) => (
                    <div
                        key={template.id}
                        className={`
              relative group rounded-xl border-2 transition-all duration-300 overflow-hidden cursor-pointer hover:shadow-xl
              ${cvData.selectedTemplate === template.id ? 'border-blue-600 ring-2 ring-blue-600 ring-offset-2' : 'border-slate-200 hover:border-blue-300'}
            `}
                        onClick={() => handleSelect(template.id)}
                    >
                        <div className={`h-32 flex items-center justify-center ${template.color}`}>
                            {template.icon}
                        </div>

                        <div className="p-5">
                            <h3 className="font-bold text-lg mb-2 text-slate-800">{template.name}</h3>
                            <p className="text-sm text-slate-500 mb-4 h-10">{template.description}</p>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleSelect(template.id);
                                }}
                                className={`
                  w-full py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2
                  ${cvData.selectedTemplate === template.id
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                                        : 'bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-700'}
                `}
                            >
                                {cvData.selectedTemplate === template.id ? (
                                    <>
                                        <Check className="w-4 h-4" /> Sélectionné
                                    </>
                                ) : (
                                    'Choisir'
                                )}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
