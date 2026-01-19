"use client";

import React, { useState } from 'react';
import { useCV, CVProvider } from '@/lib/cvContext'; // Fixed import
import { ModelSelector } from '@/components/ModelSelector';
import { CVForm } from '@/components/CVForm';
import { CVPreview } from '@/components/CVPreview';
import { DesignCustomizer } from '@/components/DesignCustomizer';
import { FileText, ArrowLeft, Eye } from 'lucide-react';

/* --- Main Layout Component --- */

const CVBuilder = () => {
  const [step, setStep] = useState<1 | 2>(1);
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const { cvData } = useCV();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-40 px-4 md:px-8 flex items-center justify-between shadow-sm print:hidden">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg text-white">
            <FileText className="w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight">CVGen</span>
        </div>

        <div className="flex items-center gap-4 text-sm font-medium">
          <div
            className={`flex items-center gap-2 cursor-pointer ${step >= 1 ? 'text-blue-600' : 'text-slate-400'}`}
            onClick={() => setStep(1)}
          >
            <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs border-current">1</span>
            <span className="hidden md:inline">Modèle</span>
          </div>
          <div className="w-8 h-px bg-slate-300"></div>
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-blue-600' : 'text-slate-400'}`}>
            <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs border-current">2</span>
            <span className="hidden md:inline">Édition & Design</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4 md:px-8 max-w-[1920px] mx-auto min-h-screen">

        {step === 1 && (
          <div className="max-w-6xl mx-auto">
            <ModelSelector onNext={() => setStep(2)} />
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-8rem)]">

            {/* Form Column */}
            <div className="w-full lg:w-1/2 h-full overflow-y-auto custom-scrollbar pr-2 pb-24 md:pb-0 space-y-6">
              <div className="flex items-center justify-between mb-2">
                <button
                  className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors"
                  onClick={() => setStep(1)}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Changer de modèle</span>
                </button>
                <span className="text-sm font-semibold text-blue-600 px-3 py-1 bg-blue-50 rounded-full">
                  {cvData.selectedTemplate}
                </span>
              </div>

              {/* Design Customizer */}
              <DesignCustomizer />

              {/* Main Form */}
              <CVForm />
            </div>

            {/* Preview Column (Desktop) */}
            <div className="hidden lg:block w-1/2 h-full bg-slate-200 rounded-xl overflow-hidden border border-slate-300 shadow-inner relative">
              <CVPreview />
            </div>

            {/* Mobile Preview Fab */}
            <button
              onClick={() => setShowMobilePreview(true)}
              className="lg:hidden fixed bottom-6 right-6 bg-slate-900 text-white px-6 py-3 rounded-full font-bold shadow-xl flex items-center gap-2 z-30 hover:bg-slate-800 transition-transform active:scale-95 fab"
            >
              <Eye className="w-5 h-5" /> Aperçu CV
            </button>

            {/* Mobile Preview Modal */}
            {showMobilePreview && (
              <CVPreview isMobileMode onClose={() => setShowMobilePreview(false)} />
            )}

          </div>
        )}

      </main>
    </div>
  );
};

export default function Page() {
  return (
    <CVProvider>
      <CVBuilder />
    </CVProvider>
  );
}
