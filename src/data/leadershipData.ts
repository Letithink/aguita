
import type { Profile } from '../types';

export const profiles: Profile[] = [
    {
        id: '1',
        name: 'María González Martínez',
        role: 'Presidenta',
        appointmentDate: 'Nombramiento: 15 de marzo de 2023',
        imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
        category: 'consejo'
    },
    {
        id: '2',
        name: 'Carlos Rodríguez López',
        role: 'Consejero Delegado',
        appointmentDate: 'Nombramiento: 20 de enero de 2022',
        imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
        category: 'consejo'
    },
    {
        id: '3',
        name: 'Ana Fernández Silva',
        role: 'Vicepresidenta',
        appointmentDate: 'Nombramiento: 10 de junio de 2023',
        imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
        category: 'consejo'
    },
    {
        id: '4',
        name: 'Juan Pérez Sánchez',
        role: 'Vocal',
        appointmentDate: 'Nombramiento: 5 de febrero de 2021',
        imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
        category: 'consejo'
    },
    {
        id: '5',
        name: 'Isabel Martín García',
        role: 'Vocal',
        appointmentDate: 'Nombramiento: 18 de septiembre de 2022',
        imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
        category: 'consejo'
    },
    {
        id: '6',
        name: 'Roberto Díaz Torres',
        role: 'Vocal',
        appointmentDate: 'Nombramiento: 25 de abril de 2023',
        imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
        category: 'consejo'
    },
    {
        id: '7',
        name: 'Laura Jiménez Ruiz',
        role: 'Directora de Auditoría',
        appointmentDate: 'Nombramiento: 12 de julio de 2022',
        imageUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop',
        category: 'auditoria'
    },
    {
        id: '8',
        name: 'Miguel Ángel Romero',
        role: 'Director de Nombramientos',
        appointmentDate: 'Nombramiento: 8 de noviembre de 2021',
        imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
        category: 'nombramientos'
    },
    {
        id: '9',
        name: 'Carmen López Vega',
        role: 'Directora de Sostenibilidad',
        appointmentDate: 'Nombramiento: 3 de mayo de 2023',
        imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
        category: 'sostenibilidad'
    },
    {
        id: '10',
        name: 'Francisco Morales Castro',
        role: 'Director de Estrategia',
        appointmentDate: 'Nombramiento: 14 de diciembre de 2022',
        imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        category: 'estrategia'
    },
    {
        id: '11',
        name: 'Patricia Hernández Ortiz',
        role: 'Directora Financiera',
        appointmentDate: 'Nombramiento: 22 de agosto de 2021',
        imageUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop',
        category: 'direccion'
    },
    {
        id: '12',
        name: 'Alberto Navarro Gil',
        role: 'Director de Operaciones',
        appointmentDate: 'Nombramiento: 30 de marzo de 2022',
        imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
        category: 'direccion'
    },
    {
        id: '13',
        name: 'Ángel Escribano Ruiz',
        role: 'Presidente Ejecutivo',
        appointmentDate: 'Último nombramiento: 26 de junio de 2025',
        imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
        category: 'delegada'
    },
    {
        id: '14',
        name: 'José Vicente de los Mozos',
        role: 'Consejero Delegado',
        appointmentDate: 'Último nombramiento: 30 de junio de 2023',
        imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
        category: 'delegada'
    }
];

export const navItems = [
    { id: 'consejo', label: 'Consejo de Administración', href: '#consejo' },
    { id: 'delegada', label: 'Comisión Delegada Ejecutiva', href: '#delegada' },
    { id: 'auditoria', label: 'Comisión de Auditoría', href: '#auditoria' },
    { id: 'nombramientos', label: 'Comisión de Nombramientos', href: '#nombramientos' },
    { id: 'sostenibilidad', label: 'Comisión de Sostenibilidad', href: '#sostenibilidad' },
    { id: 'estrategia', label: 'Comisión de Estrategia', href: '#estrategia' },
    { id: 'direccion', label: 'Comité de Dirección', href: '#direccion' }
];
