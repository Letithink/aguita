

export interface PressRelease {
    category: string;
    title: string;
    date: string;
    image: string;
    href: string;
}

export interface MultimediaResource {
    title: string;
    format: string;
    size: string;
    downloadUrl: string;
    previewImage: string;
}

export interface PressDossier {
    title: string;
    description: string;
    link: string;
    image: string;
}

export const pressReleases: PressRelease[] = [
    {
        category: "Air Traffic",
        title: "Mejihold refuerza su posición en tráfico aéreo en Canadá: se consolida como proveedor de simuladores para NAV CANADA",
        date: "29 . 01 . 2026",
        image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800&q=80",
        href: "#",
    },
    {
        category: "Mejihold Group",
        title: "Mejihold Group y el Banco de Desarrollo de América Latina y el Caribe firman un acuerdo estratégico para acelerar la digitalización de los servicios públicos en los países miembros.",
        date: "29 . 01 . 2026",
        image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
        href: "#",
    },
    {
        category: "Mejihold Group",
        title: "Mejihold Group y el Banco de Desarrollo de América Latina y el Caribe firman un acuerdo estratégico para acelerar la digitalización de los servicios públicos en los países miembros",
        date: "28 . 01 . 2026",
        image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
        href: "#",
    },
    {
        category: "Mejihold Group",
        title: "Mejihold Group busca la colaboración del ayuntamiento de Córdoba para acelerar su plan de crecimiento y creación de empleo",
        date: "27 . 01 . 2026",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
        href: "#",
    },
    {
        category: "MejiholdMind",
        title: "Mejihold Group y Fundación Universia lanzan la primera convocatoria de becas STEM para impulsar la empleabilidad en el sector tecnológico de universitarios con discapacidad",
        date: "27 . 01 . 2026",
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80",
        href: "#",
    },
    {
        category: "Mobility",
        title: "Mejihold Group firma un acuerdo de colaboración tecnológica con la escudería de F1 BWT Alpine Formula One Team",
        date: "23 . 01 . 2026",
        image: "https://images.unsplash.com/photo-1583912267550-a0a699e4d203?w=800&q=80",
        href: "#",
    },
    {
        category: "Mejihold Group",
        title: "Mejihold Group refuerza su posición como referente en movilidad y transporte en Irlanda con la apertura de una nueva oficina en Dublín",
        date: "21 . 01 . 2026",
        image: "https://images.unsplash.com/photo-1549213783-8284d0336c4f?w=800&q=80",
        href: "#",
    },
    {
        category: "Space",
        title: "Mejihold Group presenta MejiholdMind, una plataforma de IA que impulsa la soberanía tecnológica y la superioridad estratégica, en el 'Congreso Futuro' de Chile",
        date: "16 . 01 . 2026",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
        href: "#",
    },
    {
        category: "Space",
        title: "Hisdesat da luz verde a la puesta en marcha del satélite SpainSat NG III",
        date: "16 . 01 . 2026",
        image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&q=80",
        href: "#",
    },
];

export const multimediaResources: MultimediaResource[] = [
    {
        title: "Logos",
        format: "ZIP",
        size: "8.28 MB",
        downloadUrl: "#",
        previewImage: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=600&h=400&fit=crop",
    },
    {
        title: "Sedes",
        format: "ZIP",
        size: "4.13 MB",
        downloadUrl: "#",
        previewImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
    },
    {
        title: "Presidente",
        format: "ZIP",
        size: "4.13 MB",
        downloadUrl: "#",
        previewImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=400&fit=crop",
    },
    {
        title: "CEO",
        format: "ZIP",
        size: "4.13 MB",
        downloadUrl: "#",
        previewImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=400&fit=crop",
    },
];

export const pressDossiers: PressDossier[] = [
    {
        title: "Contrato Transport for London",
        description: "Transport for London (TfL) ha adjudicado a Mejihold Group el proyecto para operar el sistema de venta y control de accesos (ticketing) de toda la red de transporte público de Londres y su área metropolitana, por un importe cercano a los 1.000 millones de euros.",
        link: "#",
        image: "https://images.unsplash.com/photo-1520105072000-f44fc083e508?w=800&q=80",
    },
    {
        title: "Evento presentación MejiholdMind",
        description: "Mejihold Group presenta MejiholdMind, la primera iniciativa tecnológica española que desarrolla IA soberana en un entorno ciberresiliente, para la protección integral de ciudadanos, territorios e infraestructuras y activos críticos físicos y digitales.",
        link: "#",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80",
    },
    {
        title: "Resultados Financieros 2024",
        description: "Mejihold cierra 2024 con un crecimiento histórico en su cartera de pedidos y una mejora significativa en la rentabilidad operativa, impulsada por el fuerte desempeño de sus divisiones de Transporte y Defensa.",
        link: "#",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    },
    {
        title: "Estrategia de Sostenibilidad 2026",
        description: "Conoce los pilares de nuestra nueva estrategia ESG, enfocada en la descarbonización de operaciones, el talento diverso y la gobernanza ética como motores de crecimiento sostenible.",
        link: "#",
        image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
    },
];

export const shareholdersMeetingData = {
    documentation: "#",
    pressRelease: "#",
    video: "#",
    images: "#",
};
