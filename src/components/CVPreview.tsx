"use client";

import React, { useRef } from 'react';
import { useCV } from '@/lib/cvContext';
import { CVData, TemplateType } from '@/lib/types';
import { toJpeg } from 'html-to-image';
import jsPDF from 'jspdf';
import { Download, Printer, RefreshCw, Phone, MapPin, Mail, Globe, Linkedin, Award, X } from 'lucide-react';

/* --- Helper to get Dynamic Styles --- */
const getStyles = (design: CVData['design']) => {
    const { themeColor, fontFamily } = design;
    return {
        color: themeColor,
        fontFamily: fontFamily === 'sans' ? 'ui-sans-serif, system-ui, sans-serif' :
            fontFamily === 'serif' ? 'ui-serif, Georgia, serif' :
                fontFamily === 'mono' ? 'ui-monospace, SFMono-Regular, monospace' :
                    fontFamily === 'poppins' ? 'Poppins, sans-serif' :
                        fontFamily === 'roboto' ? 'Roboto, sans-serif' :
                            fontFamily === 'lora' ? 'Lora, serif' : 'inherit'
    };
};

/* --- Existing Templates (Updated with Dynamic Styles) --- */

const ModernTemplate = ({ data }: { data: CVData }) => {
    const style = getStyles(data.design);
    return (
        <div className="h-full w-full bg-white text-slate-800 flex flex-col" style={{ fontFamily: style.fontFamily }}>
            <div style={{ backgroundColor: '#1e293b' }} className="text-white p-8 flex items-center justify-between">
                <div className="flex-1">
                    <h1 className="text-4xl font-bold mb-2 uppercase tracking-wider">{data.personalInfo.fullName}</h1>
                    <p className="text-lg font-medium" style={{ color: style.color }}>{data.personalInfo.jobTitle || 'Professionnel'}</p>
                    <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-300">
                        <span>{data.personalInfo.email}</span>
                        <span>•</span>
                        <span>{data.personalInfo.phone}</span>
                        <span>•</span>
                        <span>{data.personalInfo.address}</span>
                    </div>
                </div>
                {data.personalInfo.photo && (
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl flex-shrink-0 ml-6">
                        <img src={data.personalInfo.photo} alt={data.personalInfo.fullName} className="w-full h-full object-cover" />
                    </div>
                )}
            </div>

            <div className="flex-1 p-8 grid grid-cols-3 gap-8">
                <div className="col-span-2 space-y-8">
                    {data.personalInfo.summary && (
                        <section>
                            <h3 className="text-xl font-bold text-slate-900 border-b-2 pb-2 mb-4 uppercase" style={{ borderColor: style.color }}>Profil</h3>
                            <p className="text-slate-600 leading-relaxed">{data.personalInfo.summary}</p>
                        </section>
                    )}

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 border-b-2 pb-2 mb-4 uppercase" style={{ borderColor: style.color }}>Expérience</h3>
                        <div className="space-y-6">
                            {data.experiences.map((exp) => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold text-lg">{exp.role}</h4>
                                        <span className="text-sm font-medium px-2 py-1 rounded bg-slate-100" style={{ color: style.color }}>{exp.period}</span>
                                    </div>
                                    <p className="text-slate-700 font-medium mb-1">{exp.company}</p>
                                    <p className="text-sm text-slate-600 whitespace-pre-line">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 border-b-2 pb-2 mb-4 uppercase" style={{ borderColor: style.color }}>Formation</h3>
                        <div className="space-y-4">
                            {data.education.map((edu) => (
                                <div key={edu.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h4 className="font-bold">{edu.degree}</h4>
                                        <span className="text-sm text-slate-500">{edu.period}</span>
                                    </div>
                                    <p className="text-slate-700">{edu.school}</p>
                                    {edu.description && <p className="text-sm text-slate-500 mt-1">{edu.description}</p>}
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="space-y-8 bg-slate-50 p-6 rounded-lg h-fit">
                    <section>
                        <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-wide">Compétences</h3>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.split(',').map((skill, i) => skill.trim() && (
                                <span key={i} className="bg-white border border-slate-200 px-3 py-1 rounded-full text-sm font-medium text-slate-700">
                                    {skill.trim()}
                                </span>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-wide">Langues</h3>
                        <div className="space-y-2 text-sm text-slate-700">
                            {data.languages.split(',').map((lang, i) => lang.trim() && (
                                <div key={i} className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: style.color }}></div>
                                    {lang.trim()}
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

/* --- NEW Professional Template (Manon Style) --- */
const ProfessionalTemplate = ({ data }: { data: CVData }) => {
    const style = getStyles(data.design);
    const themeColor = style.color; // Using user selected color instead of hardcoded teal

    return (
        <div className="h-full w-full bg-white flex text-slate-800" style={{ fontFamily: style.fontFamily }}>
            {/* Left Sidebar */}
            <div className="w-[32%] text-white p-6 space-y-8 flex flex-col" style={{ backgroundColor: themeColor }}>
                {data.personalInfo.photo && (
                    <div className="w-40 h-40 mx-auto rounded overflow-hidden shadow-lg border-2 border-white/20">
                        <img src={data.personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
                    </div>
                )}

                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-bold uppercase border-b border-white/30 pb-2 mb-4">Coordonnées</h3>
                        <ul className="space-y-3 text-sm font-light">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 opacity-80" />
                                <span>{data.personalInfo.address}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-4 h-4 flex-shrink-0 opacity-80" />
                                <span>{data.personalInfo.phone}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-4 h-4 flex-shrink-0 opacity-80" />
                                <span className="break-all">{data.personalInfo.email}</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold uppercase border-b border-white/30 pb-2 mb-4">Compétences</h3>
                        <ul className="space-y-2 text-sm font-light list-disc list-inside">
                            {data.skills.split(',').map((s, i) => s.trim() && (
                                <li key={i}>{s.trim()}</li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold uppercase border-b border-white/30 pb-2 mb-4">Langues</h3>
                        <ul className="space-y-2 text-sm font-light">
                            {data.languages.split(',').map((l, i) => l.trim() && (
                                <li key={i}>{l.trim()}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Right Content */}
            <div className="flex-1 p-10 pt-12 space-y-10">
                <div className="space-y-2">
                    <h1 className="text-5xl font-black uppercase text-slate-900 leading-tight" style={{ color: themeColor }}>{data.personalInfo.fullName}</h1>
                    <h2 className="text-2xl font-bold uppercase text-slate-800 pt-2 border-t-8 border-black w-24">{data.personalInfo.jobTitle || 'Professionnel'}</h2>
                    <div className="w-full h-2 bg-black mt-2"></div>
                </div>

                {/* Profile */}
                {data.personalInfo.summary && (
                    <section>
                        <h3 className="text-xl font-black uppercase mb-3">Profil Professionnel</h3>
                        <p className="text-slate-600 leading-relaxed text-justify">{data.personalInfo.summary}</p>
                    </section>
                )}

                {/* Experience */}
                <section>
                    <div className="border-b border-slate-300 mb-6">
                        <h3 className="text-xl font-black uppercase mb-1">Parcours Professionnel</h3>
                    </div>
                    <div className="space-y-8">
                        {data.experiences.map((exp) => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <div>
                                        <span className="font-bold text-lg">{exp.role}</span>
                                        <span className="block font-bold text-slate-700">{exp.company}</span>
                                    </div>
                                    <span className="text-sm font-medium text-slate-500">{exp.period}</span>
                                </div>
                                <ul className="mt-2 space-y-1 text-slate-600 text-sm list-disc list-outside ml-4">
                                    {exp.description.split('\n').map((line, i) => line.trim() && (
                                        <li key={i}>{line.replace(/^[•-]\s*/, '')}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Education */}
                <section>
                    <div className="border-b border-slate-300 mb-6">
                        <h3 className="text-xl font-black uppercase mb-1">Formation</h3>
                    </div>
                    <div className="space-y-4">
                        {data.education.map((edu) => (
                            <div key={edu.id}>
                                <div className="flex justify-between items-baseline font-bold text-slate-900">
                                    <h4>{edu.degree}</h4>
                                    <span className="text-sm font-normal text-slate-500">{edu.period}</span>
                                </div>
                                <div className="text-slate-700">{edu.school} {edu.description && `- ${edu.description}`}</div>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </div>
    );
};

/* --- NEW Executive Template (Benjamin Style) --- */
const ExecutiveTemplate = ({ data }: { data: CVData }) => {
    const style = getStyles(data.design);
    const themeColor = style.color; // Primary accent color

    return (
        <div className="h-full w-full bg-white text-slate-800 p-12 flex flex-col font-sans" style={{ fontFamily: style.fontFamily }}>

            {/* Header */}
            <header className="flex justify-between items-start mb-16 relative">
                <div className="pt-4 border-l-2 pl-6" style={{ borderColor: themeColor }}>
                    <h1 className="text-5xl font-light uppercase tracking-[0.1em] leading-none mb-2">{data.personalInfo.fullName.split(' ')[0]}</h1>
                    <h1 className="text-5xl font-bold uppercase tracking-[0.1em] leading-none text-slate-900">{data.personalInfo.fullName.split(' ').slice(1).join(' ')}</h1>
                </div>
                {data.personalInfo.photo && (
                    <div className="w-48 h-48 rounded-full overflow-hidden grayscale contrast-125">
                        <img src={data.personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
                    </div>
                )}
            </header>

            <div className="flex gap-12 flex-1">

                {/* Left Column (Narrow) */}
                <div className="w-1/3 space-y-12">

                    <section>
                        <h3 className="text-xl font-bold uppercase tracking-widest mb-6">Contact</h3>
                        <div className="space-y-2 text-sm text-slate-600">
                            <p>{data.personalInfo.phone}</p>
                            <p>{data.personalInfo.email}</p>
                            <p>{data.personalInfo.address}</p>
                        </div>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold uppercase tracking-widest mb-6">Formation</h3>
                        <div className="relative border-l border-slate-300 ml-1.5 space-y-8 pl-6 pb-2">
                            {data.education.map((edu) => (
                                <div key={edu.id} className="relative">
                                    <div className="absolute -left-[29px] top-1.5 w-3 h-3 rounded-full border-2 border-slate-800 bg-white"></div>
                                    <h4 className="font-bold text-sm uppercase">{edu.degree}</h4>
                                    <div className="text-xs text-slate-500 font-bold mb-1">{edu.period}</div>
                                    <div className="text-sm text-slate-600">{edu.school}</div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold uppercase tracking-widest mb-6">Compétences</h3>
                        <ul className="space-y-2 text-sm text-slate-600 list-disc list-outside ml-4">
                            {data.skills.split(',').map((s, i) => s.trim() && (
                                <li key={i}>{s.trim()}</li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold uppercase tracking-widest mb-6">Langues</h3>
                        <ul className="space-y-2 text-sm text-slate-600 list-disc list-outside ml-4">
                            {data.languages.split(',').map((s, i) => s.trim() && (
                                <li key={i}>{s.trim()}</li>
                            ))}
                        </ul>
                    </section>

                </div>

                {/* Right Column (Wide) */}
                <div className="w-2/3 space-y-12">

                    {data.personalInfo.summary && (
                        <section>
                            <h3 className="text-xl font-bold uppercase tracking-widest mb-6">Profil</h3>
                            <p className="text-slate-600 leading-relaxed text-justify">
                                {data.personalInfo.summary}
                            </p>
                        </section>
                    )}

                    <section>
                        <h3 className="text-xl font-bold uppercase tracking-widest mb-6">Expériences <br /> Professionnelles</h3>
                        <div className="relative border-l border-slate-300 ml-1.5 space-y-10 pl-8 pb-2">
                            {data.experiences.map((exp) => (
                                <div key={exp.id} className="relative">
                                    <div className="absolute -left-[37px] top-1.5 w-4 h-4 rounded-full border-2 bg-white" style={{ borderColor: themeColor }}></div>
                                    <h4 className="font-bold text-lg uppercase">{exp.role} - {exp.company}</h4>
                                    <div className="text-sm font-bold text-slate-400 mb-4">{exp.period}</div>

                                    <ul className="space-y-2 text-sm text-slate-600 list-disc list-outside ml-4">
                                        {exp.description.split('\n').map((line, i) => line.trim() && (
                                            <li key={i}>{line.replace(/^[•-]\s*/, '')}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>

                </div>

            </div>

        </div>
    );
};

/* --- Other Existing Templates (Simplified for brevity, but should use dynamic styles) --- */
const ClassicTemplate = ({ data }: { data: CVData }) => {
    const style = getStyles(data.design);
    return (
        <div className="h-full w-full bg-white text-black p-12 max-w-full" style={{ fontFamily: style.fontFamily }}>
            <div className="text-center border-b-2 border-black pb-8 mb-8">
                <h1 className="text-4xl font-bold uppercase tracking-widest mb-4">{data.personalInfo.fullName}</h1>
                <p className="text-md space-x-4">
                    <span>{data.personalInfo.address}</span>
                    <span>|</span>
                    <span>{data.personalInfo.phone}</span>
                    <span>|</span>
                    <span>{data.personalInfo.email}</span>
                </p>
            </div>
            {/* ... Rest of content similarly updated mostly just font ... */}
            {data.personalInfo.summary && (
                <section className="mb-8">
                    <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-1">Résumé</h3>
                    <p className="leading-relaxed text-justify">{data.personalInfo.summary}</p>
                </section>
            )}
            <section className="mb-8">
                <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-1">Expérience</h3>
                {data.experiences.map((exp) => (
                    <div key={exp.id} className="mb-6">
                        <div className="flex justify-between font-bold mb-1">
                            <h4 className="text-lg">{exp.company}</h4>
                            <span>{exp.period}</span>
                        </div>
                        <div className="italic mb-2">{exp.role}</div>
                        <p className="text-sm leading-relaxed whitespace-pre-line">{exp.description}</p>
                    </div>
                ))}
            </section>
            <section className="mb-8">
                <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-1">Formation</h3>
                {data.education.map((edu) => (
                    <div key={edu.id} className="mb-4">
                        <div className="flex justify-between font-bold">
                            <h4>{edu.school}</h4>
                            <span>{edu.period}</span>
                        </div>
                        <div>{edu.degree}</div>
                    </div>
                ))}
            </section>
            <div className="grid grid-cols-2 gap-8">
                <section>
                    <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-1">Compétences</h3>
                    <p className="leading-relaxed">{data.skills}</p>
                </section>
                <section>
                    <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-1">Langues</h3>
                    <p className="leading-relaxed">{data.languages}</p>
                </section>
            </div>
        </div>
    )
};

const CreativeTemplate = ({ data }: { data: CVData }) => {
    const style = getStyles(data.design);

    return (
        <div className="h-full w-full bg-white text-slate-800 flex" style={{ fontFamily: style.fontFamily }}>
            <div className="w-1/3 text-white p-8 flex flex-col items-center text-center" style={{ backgroundColor: style.color }}>
                {data.personalInfo.photo && (
                    <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white/30 shadow-xl mb-6">
                        <img src={data.personalInfo.photo} alt={data.personalInfo.fullName} className="w-full h-full object-cover" />
                    </div>
                )}
                <h1 className="text-2xl font-bold mb-2">{data.personalInfo.fullName}</h1>
                <p className="text-white/80 font-medium mb-8">{data.experiences[0]?.role}</p>

                <div className="w-full space-y-6 text-left text-sm text-white/90">
                    <div>
                        <h3 className="font-bold text-white uppercase tracking-widest mb-2 border-b border-white/30 pb-1">Contact</h3>
                        <div className="space-y-1">
                            <p>{data.personalInfo.email}</p>
                            <p>{data.personalInfo.phone}</p>
                            <p>{data.personalInfo.address}</p>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-white uppercase tracking-widest mb-2 border-b border-white/30 pb-1">Compétences</h3>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.split(',').map((s, i) => s.trim() && (
                                <span key={i} className="bg-black/20 px-2 py-1 rounded text-xs">{s.trim()}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-2/3 p-10">
                {/* Same as before but with colors respecting theme */}
                {data.personalInfo.summary && (
                    <section className="mb-10">
                        <h3 className="font-bold text-xl uppercase mb-4 flex items-center gap-2" style={{ color: style.color }}>
                            <span className="w-8 h-1" style={{ backgroundColor: style.color }}></span> À propos
                        </h3>
                        <p className="text-slate-600 leading-relaxed">{data.personalInfo.summary}</p>
                    </section>
                )}

                <section className="mb-10">
                    <h3 className="font-bold text-xl uppercase mb-6 flex items-center gap-2" style={{ color: style.color }}>
                        <span className="w-8 h-1" style={{ backgroundColor: style.color }}></span> Expérience
                    </h3>
                    <div className="space-y-8 border-l-2 ml-2 pl-6" style={{ borderColor: `${style.color}33` }}>
                        {data.experiences.map((exp) => (
                            <div key={exp.id} className="relative">
                                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-white" style={{ backgroundColor: style.color }}></div>
                                <h4 className="font-bold text-lg text-slate-800">{exp.role}</h4>
                                <p className="font-medium text-sm mb-2" style={{ color: style.color }}>{exp.company} | {exp.period}</p>
                                <p className="text-slate-600 text-sm">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h3 className="font-bold text-xl uppercase mb-6 flex items-center gap-2" style={{ color: style.color }}>
                        <span className="w-8 h-1" style={{ backgroundColor: style.color }}></span> Formation
                    </h3>
                    <div className="space-y-6">
                        {data.education.map((edu) => (
                            <div key={edu.id} className="p-4 rounded-lg" style={{ backgroundColor: `${style.color}11`, borderLeft: `4px solid ${style.color}` }}>
                                <div className="flex justify-between items-center mb-1">
                                    <h4 className="font-bold text-slate-800">{edu.degree}</h4>
                                    <span className="text-xs font-bold" style={{ color: style.color }}>{edu.period}</span>
                                </div>
                                <p className="text-slate-600 text-sm">{edu.school}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
};

const MinimalistTemplate = ({ data }: { data: CVData }) => {
    const style = getStyles(data.design);
    return (
        <div className='h-full w-full bg-white text-neutral-800 p-12' style={{ fontFamily: style.fontFamily }}>
            {/* Same content, just applying font ... */}
            <header className="mb-16">
                <h1 className="text-5xl font-light mb-4 text-neutral-900">{data.personalInfo.fullName}</h1>
                <div className="flex gap-6 text-sm text-neutral-500 tracking-wide">
                    <span className="pb-1 border-b border-neutral-300">{data.personalInfo.email}</span>
                    <span className="pb-1 border-b border-neutral-300">{data.personalInfo.phone}</span>
                </div>
            </header>

            <div className="grid grid-cols-12 gap-8">
                <div className="col-span-8 space-y-12">
                    {data.personalInfo.summary && (
                        <p className="text-lg leading-relaxed text-neutral-600 italic font-light">"{data.personalInfo.summary}"</p>
                    )}
                    <section>
                        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 mb-6">Expérience</h3>
                        <div className="space-y-10">
                            {data.experiences.map((exp) => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline mb-2">
                                        <h4 className="text-xl font-medium">{exp.role}</h4>
                                        <span className="text-sm text-neutral-400 font-sans">{exp.period}</span>
                                    </div>
                                    <div className="text-neutral-500 py-1 mb-2">{exp.company}</div>
                                    <p className="text-neutral-600 leading-relaxed font-light">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
                <div className="col-span-4 space-y-12 border-l border-neutral-100 pl-8">
                    <section>
                        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 mb-6">Compétences</h3>
                        <ul className="space-y-2 text-neutral-600 font-light">
                            {data.skills.split(',').map((s, i) => s.trim() && (
                                <li key={i}>{s.trim()}</li>
                            ))}
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    )
}


/* --- Main Preview Component --- */

export const CVPreview = ({ isMobileMode, onClose }: { isMobileMode?: boolean; onClose?: () => void }) => {
    const { cvData } = useCV();
    const cvRef = useRef<HTMLDivElement>(null);
    const [isExporting, setIsExporting] = React.useState(false);

    const handleExport = async () => {
        if (!cvRef.current) return;
        setIsExporting(true);

        try {
            // Small timeout to ensure styles are applied
            await new Promise(resolve => setTimeout(resolve, 100));

            const imgData = await toJpeg(cvRef.current, {
                quality: 0.95,
                backgroundColor: '#ffffff',
                pixelRatio: 2,
            });

            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4',
            });

            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();

            pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`CV_${cvData.personalInfo.fullName.replace(/\s+/g, '_') || 'Mon_CV'}.pdf`);
        } catch (error) {
            console.error('Export failed', error);
            alert("Erreur lors de l'export du PDF. Si cela persiste, essayez d'imprimer ('Ctrl+P') en PDF.");
        } finally {
            setIsExporting(false);
        }
    };

    const TemplateComponent = {
        modern: ModernTemplate,
        classic: ClassicTemplate,
        creative: CreativeTemplate,
        minimalist: MinimalistTemplate,
        professional: ProfessionalTemplate, // NEW
        executive: ExecutiveTemplate,       // NEW
    }[cvData.selectedTemplate];

    return (
        <div className={`h-full flex flex-col ${isMobileMode ? 'fixed inset-0 z-50 bg-slate-100' : 'sticky top-0 h-screen'}`}>

            {/* Toolbar */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between shadow-lg z-10 print:hidden">
                <div className="flex items-center gap-4">
                    {isMobileMode && (
                        <button onClick={onClose} className="px-3 py-1.5 rounded bg-slate-700 hover:bg-slate-600 text-sm font-medium">
                            Fermer
                        </button>
                    )}
                    <h2 className="font-bold hidden md:block">Aperçu</h2>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => window.print()}
                        className="p-2 hover:bg-slate-700 rounded transition-colors text-slate-300 hidden md:block"
                        title="Imprimer"
                    >
                        <Printer className="w-5 h-5" />
                    </button>
                    <button
                        onClick={handleExport}
                        disabled={isExporting}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded font-medium transition-all shadow-lg hover:shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isExporting ? '...' : <><Download className="w-4 h-4" /> Télécharger</>}
                    </button>
                </div>
            </div>

            {/* Preview Area */}
            <div className={`flex-1 overflow-y-auto p-4 md:p-8 bg-slate-200 flex justify-center ${isMobileMode ? '' : 'custom-scrollbar'} print:bg-white print:p-0 print:overflow-visible`}>
                <div
                    ref={cvRef}
                    className="bg-white shadow-2xl w-full max-w-[210mm] min-h-[297mm] origin-top transform transition-transform duration-300 print:shadow-none print:w-full print:max-w-none print:h-auto"
                    style={{ width: '210mm', height: '297mm' }} // Fixed A4 size
                >
                    {TemplateComponent ? <TemplateComponent data={cvData} /> : <ModernTemplate data={cvData} />}
                </div>
            </div>
        </div>
    );
};
