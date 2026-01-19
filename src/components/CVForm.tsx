"use client";

import React, { useState } from 'react';
import { useCV } from '@/lib/cvContext';
import { Plus, Trash2, Upload, ChevronDown, ChevronUp, Briefcase, GraduationCap, User, Languages as LangIcon, Wrench } from 'lucide-react';

export const CVForm = () => {
    const { cvData, dispatch } = useCV();
    const [expandedSection, setExpandedSection] = useState<string | null>('personal');

    const toggleSection = (section: string) => {
        setExpandedSection(expandedSection === section ? null : section);
    };

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                dispatch({
                    type: 'UPDATE_PERSONAL_INFO',
                    payload: { photo: reader.result as string },
                });
            };
            reader.readAsDataURL(file);
        }
    };

    const showPhotoInput = ['modern', 'creative', 'professional', 'executive'].includes(cvData.selectedTemplate);

    return (
        <div className="space-y-6 pb-20 md:pb-0">

            {/* Personal Info */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div
                    className="flex items-center justify-between cursor-pointer mb-4"
                    onClick={() => toggleSection('personal')}
                >
                    <div className="flex items-center gap-2 text-lg font-semibold text-slate-800">
                        <User className="w-5 h-5 text-blue-500" />
                        <h3>Informations Personnelles</h3>
                    </div>
                    {expandedSection === 'personal' ? <ChevronUp /> : <ChevronDown />}
                </div>

                {expandedSection === 'personal' && (
                    <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
                        {showPhotoInput && (
                            <div className="flex flex-col items-center gap-4 p-4 border-2 border-dashed border-slate-200 rounded-lg bg-slate-50">
                                {cvData.personalInfo.photo ? (
                                    <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-white shadow-md">
                                        <img src={cvData.personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
                                    </div>
                                ) : (
                                    <div className="w-24 h-24 rounded-full bg-slate-200 flex items-center justify-center text-slate-400">
                                        <User className="w-12 h-12" />
                                    </div>
                                )}
                                <label className="cursor-pointer bg-white px-4 py-2 border border-slate-300 rounded-md text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm text-slate-700 flex items-center gap-2">
                                    <Upload className="w-4 h-4" />
                                    {cvData.personalInfo.photo ? 'Changer la photo' : 'Ajouter une photo'}
                                    <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
                                </label>
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Nom complet *</label>
                                <input
                                    type="text"
                                    value={cvData.personalInfo.fullName}
                                    onChange={(e) => dispatch({ type: 'UPDATE_PERSONAL_INFO', payload: { fullName: e.target.value } })}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                                    placeholder="Jean Dupont"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                                <input
                                    type="email"
                                    value={cvData.personalInfo.email}
                                    onChange={(e) => dispatch({ type: 'UPDATE_PERSONAL_INFO', payload: { email: e.target.value } })}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                                    placeholder="jean.dupont@email.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Téléphone</label>
                                <input
                                    type="tel"
                                    value={cvData.personalInfo.phone}
                                    onChange={(e) => dispatch({ type: 'UPDATE_PERSONAL_INFO', payload: { phone: e.target.value } })}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                                    placeholder="06 12 34 56 78"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Adresse</label>
                                <input
                                    type="text"
                                    value={cvData.personalInfo.address}
                                    onChange={(e) => dispatch({ type: 'UPDATE_PERSONAL_INFO', payload: { address: e.target.value } })}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                                    placeholder="Paris, France"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Résumé professionnel</label>
                            <textarea
                                value={cvData.personalInfo.summary}
                                onChange={(e) => dispatch({ type: 'UPDATE_PERSONAL_INFO', payload: { summary: e.target.value } })}
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none h-24 resize-none"
                                placeholder="Brève description de votre profil..."
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Experience */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div
                    className="flex items-center justify-between cursor-pointer mb-4"
                    onClick={() => toggleSection('experience')}
                >
                    <div className="flex items-center gap-2 text-lg font-semibold text-slate-800">
                        <Briefcase className="w-5 h-5 text-blue-500" />
                        <h3>Expérience Professionnelle</h3>
                    </div>
                    {expandedSection === 'experience' ? <ChevronUp /> : <ChevronDown />}
                </div>

                {expandedSection === 'experience' && (
                    <div className="space-y-6 animate-in slide-in-from-top-2 duration-300">
                        {cvData.experiences.map((exp, index) => (
                            <div key={exp.id} className="p-4 rounded-lg border border-slate-200 bg-slate-50 relative group">
                                <button
                                    onClick={() => dispatch({ type: 'REMOVE_EXPERIENCE', payload: exp.id })}
                                    className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-red-500 hover:bg-white rounded-md transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                                    <input
                                        placeholder="Poste occupé"
                                        value={exp.role}
                                        onChange={(e) => dispatch({ type: 'UPDATE_EXPERIENCE', payload: { id: exp.id, data: { role: e.target.value } } })}
                                        className="bg-transparent border-b border-slate-300 focus:border-blue-500 px-2 py-1 outline-none font-medium placeholder:font-normal"
                                    />
                                    <input
                                        placeholder="Entreprise"
                                        value={exp.company}
                                        onChange={(e) => dispatch({ type: 'UPDATE_EXPERIENCE', payload: { id: exp.id, data: { company: e.target.value } } })}
                                        className="bg-transparent border-b border-slate-300 focus:border-blue-500 px-2 py-1 outline-none placeholder:font-normal"
                                    />
                                    <input
                                        placeholder="Période (ex: 2020-2023)"
                                        value={exp.period}
                                        onChange={(e) => dispatch({ type: 'UPDATE_EXPERIENCE', payload: { id: exp.id, data: { period: e.target.value } } })}
                                        className="bg-transparent border-b border-slate-300 focus:border-blue-500 px-2 py-1 outline-none placeholder:font-normal md:col-span-2"
                                    />
                                </div>
                                <textarea
                                    placeholder="Description des missions..."
                                    value={exp.description}
                                    onChange={(e) => dispatch({ type: 'UPDATE_EXPERIENCE', payload: { id: exp.id, data: { description: e.target.value } } })}
                                    className="w-full bg-transparent border border-slate-300 rounded-md p-2 focus:border-blue-500 outline-none text-sm h-20 resize-none"
                                />
                            </div>
                        ))}

                        <button
                            onClick={() => dispatch({ type: 'ADD_EXPERIENCE', payload: { id: Date.now().toString(), role: '', company: '', period: '', description: '' } })}
                            className="w-full py-3 border-2 border-dashed border-slate-300 rounded-lg text-slate-500 font-medium hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
                        >
                            <Plus className="w-5 h-5" /> Ajouter une expérience
                        </button>
                    </div>
                )}
            </div>

            {/* Education */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div
                    className="flex items-center justify-between cursor-pointer mb-4"
                    onClick={() => toggleSection('education')}
                >
                    <div className="flex items-center gap-2 text-lg font-semibold text-slate-800">
                        <GraduationCap className="w-5 h-5 text-blue-500" />
                        <h3>Formation</h3>
                    </div>
                    {expandedSection === 'education' ? <ChevronUp /> : <ChevronDown />}
                </div>

                {expandedSection === 'education' && (
                    <div className="space-y-6 animate-in slide-in-from-top-2 duration-300">
                        {cvData.education.map((edu) => (
                            <div key={edu.id} className="p-4 rounded-lg border border-slate-200 bg-slate-50 relative">
                                <button
                                    onClick={() => dispatch({ type: 'REMOVE_EDUCATION', payload: edu.id })}
                                    className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-red-500 hover:bg-white rounded-md transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                                    <input
                                        placeholder="Diplôme"
                                        value={edu.degree}
                                        onChange={(e) => dispatch({ type: 'UPDATE_EDUCATION', payload: { id: edu.id, data: { degree: e.target.value } } })}
                                        className="bg-transparent border-b border-slate-300 focus:border-blue-500 px-2 py-1 outline-none font-medium placeholder:font-normal"
                                    />
                                    <input
                                        placeholder="École / Université"
                                        value={edu.school}
                                        onChange={(e) => dispatch({ type: 'UPDATE_EDUCATION', payload: { id: edu.id, data: { school: e.target.value } } })}
                                        className="bg-transparent border-b border-slate-300 focus:border-blue-500 px-2 py-1 outline-none placeholder:font-normal"
                                    />
                                    <input
                                        placeholder="Période"
                                        value={edu.period}
                                        onChange={(e) => dispatch({ type: 'UPDATE_EDUCATION', payload: { id: edu.id, data: { period: e.target.value } } })}
                                        className="bg-transparent border-b border-slate-300 focus:border-blue-500 px-2 py-1 outline-none placeholder:font-normal md:col-span-2"
                                    />
                                </div>
                                <textarea
                                    placeholder="Description (optionnel)..."
                                    value={edu.description || ''}
                                    onChange={(e) => dispatch({ type: 'UPDATE_EDUCATION', payload: { id: edu.id, data: { description: e.target.value } } })}
                                    className="w-full bg-transparent border border-slate-300 rounded-md p-2 focus:border-blue-500 outline-none text-sm h-16 resize-none"
                                />
                            </div>
                        ))}

                        <button
                            onClick={() => dispatch({ type: 'ADD_EDUCATION', payload: { id: Date.now().toString(), degree: '', school: '', period: '' } })}
                            className="w-full py-3 border-2 border-dashed border-slate-300 rounded-lg text-slate-500 font-medium hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
                        >
                            <Plus className="w-5 h-5" /> Ajouter une formation
                        </button>
                    </div>
                )}
            </div>

            {/* Skills & Lang */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-2 text-lg font-semibold text-slate-800 mb-4">
                        <Wrench className="w-5 h-5 text-blue-500" />
                        <h3>Compétences</h3>
                    </div>
                    <textarea
                        value={cvData.skills}
                        onChange={(e) => dispatch({ type: 'UPDATE_SKILLS', payload: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none h-32 resize-none text-sm"
                        placeholder="JavaScript, React, Tailwind CSS, Gestion de projet..."
                    />
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-2 text-lg font-semibold text-slate-800 mb-4">
                        <LangIcon className="w-5 h-5 text-blue-500" />
                        <h3>Langues</h3>
                    </div>
                    <textarea
                        value={cvData.languages}
                        onChange={(e) => dispatch({ type: 'UPDATE_LANGUAGES', payload: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none h-32 resize-none text-sm"
                        placeholder="Français (natif), Anglais (courant)..."
                    />
                </div>
            </div>

        </div>
    );
};
