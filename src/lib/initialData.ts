import { CVData } from './types';

export const initialCVData: CVData = {
    selectedTemplate: 'modern',
    design: {
        themeColor: '#2563eb', // blue-600
        fontFamily: 'sans',
    },
    personalInfo: {
        fullName: '',
        jobTitle: '',
        email: '',
        phone: '',
        address: '',
        summary: '',
        photo: '',
    },
    experiences: [],
    education: [],
    skills: '',
    languages: '',
};

export const exampleCVData: CVData = {
    selectedTemplate: 'professional',
    design: {
        themeColor: '#0f766e', // teal-700
        fontFamily: 'roboto',
    },
    personalInfo: {
        fullName: 'Manon Petit',
        jobTitle: 'Infirmière',
        email: 'manon.petit@exemple.fr',
        phone: '06 33 65 98 54',
        address: '109 Square de la Couronne, 75009, Paris',
        summary: 'Infirmière minutieuse et attentive, ayant un excellent relationnel avec ses patients et ses collègues. Technicienne aguerrue capable d\'accomplir tous les gestes spécialisés propres aux soins gériatriques en traitant constamment les patients avec bienveillance.',
        photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80',
    },
    experiences: [
        {
            id: '1',
            role: 'Infirmière',
            company: 'Clinique privée la Salamandre',
            period: '02/2020 - Actuel',
            description: '• Intervention rapide et efficace dans les situations d\'urgence.\n• Réalisation des soins infirmiers selon le plan de traitement.\n• Conduite de l\'entretien infirmier, recueil d\'informations.',
        },
        {
            id: '2',
            role: 'Infirmière',
            company: 'Hôpital public Serpentine',
            period: '02/2018 - 01/2020',
            description: '• Alerte du personnel médical lors des situations d\'urgence.\n• Partage d\'informations avec les équipes médicales.\n• Réalisation des soins infirmiers d\'hygiène et de confort.',
        },
    ],
    education: [
        {
            id: '1',
            degree: 'Diplôme d\'État',
            school: 'École d\'infirmier Lesac',
            period: '09/2013 - 07/2015',
            description: 'Médecine',
        },
    ],
    skills: 'Prise des constantes, Prévention des escarres, Gestion du stress, Recueil des données cliniques, Hygiène et asepsie',
    languages: 'Français (Langue maternelle), Anglais (Opérationnel)',
};
