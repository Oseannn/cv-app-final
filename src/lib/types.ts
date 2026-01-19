export type TemplateType = 'modern' | 'classic' | 'creative' | 'minimalist' | 'professional' | 'executive';

export type FontFamily = 'sans' | 'serif' | 'mono' | 'poppins' | 'roboto' | 'lora';

export interface Experience {
    id: string;
    role: string;
    company: string;
    period: string;
    description: string;
}

export interface Education {
    id: string;
    degree: string;
    school: string;
    period: string;
    description?: string;
}

export interface DesignSettings {
    themeColor: string;
    fontFamily: FontFamily;
}

export interface CVData {
    personalInfo: {
        fullName: string;
        email: string;
        phone: string;
        address: string;
        photo?: string;
        summary: string;
        jobTitle?: string;
    };
    experiences: Experience[];
    education: Education[];
    skills: string;
    languages: string;
    selectedTemplate: TemplateType;
    design: DesignSettings;
}

export type CVAction =
    | { type: 'SET_TEMPLATE'; payload: TemplateType }
    | { type: 'UPDATE_PERSONAL_INFO'; payload: Partial<CVData['personalInfo']> }
    | { type: 'ADD_EXPERIENCE'; payload: Experience }
    | { type: 'UPDATE_EXPERIENCE'; payload: { id: string; data: Partial<Experience> } }
    | { type: 'REMOVE_EXPERIENCE'; payload: string }
    | { type: 'REORDER_EXPERIENCE'; payload: Experience[] }
    | { type: 'ADD_EDUCATION'; payload: Education }
    | { type: 'UPDATE_EDUCATION'; payload: { id: string; data: Partial<Education> } }
    | { type: 'REMOVE_EDUCATION'; payload: string }
    | { type: 'REORDER_EDUCATION'; payload: Education[] }
    | { type: 'UPDATE_SKILLS'; payload: string }
    | { type: 'UPDATE_LANGUAGES'; payload: string }
    | { type: 'UPDATE_DESIGN'; payload: Partial<DesignSettings> }
    | { type: 'LOAD_DATA'; payload: CVData }
    | { type: 'RESET_DATA' };
