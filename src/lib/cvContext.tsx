"use client";

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { CVData, CVAction } from './types';
import { initialCVData, exampleCVData } from './initialData';

const CVContext = createContext<{
    cvData: CVData;
    dispatch: React.Dispatch<CVAction>;
} | null>(null);

const cvReducer = (state: CVData, action: CVAction): CVData => {
    switch (action.type) {
        case 'SET_TEMPLATE':
            return { ...state, selectedTemplate: action.payload };
        case 'UPDATE_PERSONAL_INFO':
            return { ...state, personalInfo: { ...state.personalInfo, ...action.payload } };
        case 'ADD_EXPERIENCE':
            return { ...state, experiences: [...state.experiences, action.payload] };
        case 'UPDATE_EXPERIENCE':
            return {
                ...state,
                experiences: state.experiences.map((exp) =>
                    exp.id === action.payload.id ? { ...exp, ...action.payload.data } : exp
                ),
            };
        case 'REMOVE_EXPERIENCE':
            return {
                ...state,
                experiences: state.experiences.filter((exp) => exp.id !== action.payload),
            };
        case 'ADD_EDUCATION':
            return { ...state, education: [...state.education, action.payload] };
        case 'UPDATE_EDUCATION':
            return {
                ...state,
                education: state.education.map((edu) =>
                    edu.id === action.payload.id ? { ...edu, ...action.payload.data } : edu
                ),
            };
        case 'REMOVE_EDUCATION':
            return {
                ...state,
                education: state.education.filter((edu) => edu.id !== action.payload),
            };
        case 'UPDATE_SKILLS':
            return { ...state, skills: action.payload };
        case 'UPDATE_LANGUAGES':
            return { ...state, languages: action.payload };
        case 'UPDATE_DESIGN':
            // Merge existing design with updates, ensuring full object structure
            return { ...state, design: { ...state.design, ...action.payload } };
        case 'LOAD_DATA':
            return action.payload;
        case 'RESET_DATA':
            return initialCVData;
        default:
            return state;
    }
};

export const CVProvider = ({ children }: { children: React.ReactNode }) => {
    const [cvData, dispatch] = useReducer(cvReducer, initialCVData);

    useEffect(() => {
        const saved = localStorage.getItem('cvData');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                // Ensure design object exists for backward compatibility
                if (!parsed.design) {
                    parsed.design = initialCVData.design;
                }
                dispatch({ type: 'LOAD_DATA', payload: parsed });
            } catch (e) {
                console.error('Failed to parse saved CV data', e);
            }
        } else {
            // Load initial data (empty) instead of example data
            dispatch({ type: 'LOAD_DATA', payload: initialCVData });
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('cvData', JSON.stringify(cvData));
    }, [cvData]);

    return (
        <CVContext.Provider value={{ cvData, dispatch }}>
            {children}
        </CVContext.Provider>
    );
};

export const useCV = () => {
    const context = useContext(CVContext);
    if (!context) {
        throw new Error('useCV must be used within a CVProvider');
    }
    return context;
};
