export interface NavItem {
    id: string;
    label: string;
    href: string;
}

export interface Profile {
    id: string;
    name: string;
    role: string;
    appointmentDate: string;
    imageUrl: string;
    category?: string;
}
