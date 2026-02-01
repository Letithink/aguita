

export interface BlogArticle {
    category: string;
    title: string;
    date: string;
    image: string;
    href: string;
}

export const blogCategories = [
    { id: "defence", name: "Defence" },
    { id: "airtraffic", name: "Air Traffic" },
    { id: "space", name: "Space" },
    { id: "mobility", name: "Mobility" },
];

export const blogArticles: Record<string, BlogArticle[]> = {
    defence: [
        {
            category: "Defence",
            title: "Movilidad Militar: tecnología para una defensa europea ágil y segura",
            date: "12 . 01 . 2026",
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
            href: "#",
        },
        {
            category: "Defence",
            title: "Las amenazas híbridas, el nuevo enemigo invisible",
            date: "09 . 12 . 2025",
            image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
            href: "#",
        },
        {
            category: "Defence",
            title: "¿Por qué los carros de combate son estratégicos en el escenario bélico actual?",
            date: "03 . 12 . 2025",
            image: "https://images.unsplash.com/photo-1472653816316-3ad6f10a6592?w=800&q=80",
            href: "#",
        },
        {
            category: "Defence",
            title: "¿Cómo se fabrica un carro de combate? ¿Es como producir un automóvil?",
            date: "03 . 12 . 2025",
            image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80",
            href: "#",
        },
        {
            category: "Defence",
            title: "VCR 8×8 Dragón: el salto al futuro del Ejército de Tierra",
            date: "01 . 12 . 2025",
            image: "https://images.unsplash.com/photo-1577495508326-19a1b3cf65b7?w=800&q=80",
            href: "#",
        },
        {
            category: "Defence",
            title: "FAMOUS o cómo Indra impulsa el futuro de los vehículos blindados europeos",
            date: "01 . 12 . 2025",
            image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80",
            href: "#",
        },
    ],
    airtraffic: [
        {
            category: "Air Traffic",
            title: "UTM: ¿por qué es necesario un gestor de navegación de drones?",
            date: "19 . 01 . 2026",
            image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80",
            href: "#",
        },
        {
            category: "Air Traffic",
            title: "Startical: ¿por qué los vuelos transoceánicos serán más seguros y eficientes?",
            date: "16 . 01 . 2026",
            image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
            href: "#",
        },
        {
            category: "Air Traffic",
            title: "La torre digital remota más avanzada del mundo está en…",
            date: "28 . 11 . 2025",
            image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800&q=80",
            href: "#",
        },
        {
            category: "Air Traffic",
            title: "¿Qué es el Cielo Único Europeo y cuál es el papel de Indra?",
            date: "27 . 11 . 2025",
            image: "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=800&q=80",
            href: "#",
        },
        {
            category: "Air Traffic",
            title: "Radios Park Air: 'la voz' para despegues y aterrizajes seguros",
            date: "27 . 11 . 2025",
            image: "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800&q=80",
            href: "#",
        },
        {
            category: "Air Traffic",
            title: "Digital NOTAM: avisos que aportan seguridad y contribuyen a la puntualidad de los vuelos",
            date: "27 . 11 . 2025",
            image: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800&q=80",
            href: "#",
        },
        {
            category: "Air Traffic",
            title: "Así opera el mayor centro de torres digitales remotas del mundo",
            date: "26 . 11 . 2025",
            image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&q=80",
            href: "#",
        },
    ],
    space: [
        {
            category: "Space",
            title: "Sensor de Tracking o cómo monitorizar la 'basura espacial' garantiza un futuro más seguro",
            date: "31 . 12 . 2025",
            image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&q=80",
            href: "#",
        },
        {
            category: "Space",
            title: "Sistema Galileo: la soberanía tecnológica europea cuelga del cielo",
            date: "31 . 12 . 2025",
            image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&q=80",
            href: "#",
        },
        {
            category: "Space",
            title: "Mini4EO de Indra: un pequeño gran observador de la Tierra",
            date: "31 . 12 . 2025",
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
            href: "#",
        },
    ],
    mobility: [
        {
            category: "Mobility",
            title: "Open Digital Signalling: adiós a las barreras entre sistemas ferroviarios europeos",
            date: "12 . 01 . 2026",
            image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800&q=80",
            href: "#",
        },
        {
            category: "Mobility",
            title: "El desafío actual en la gestión del tráfico ferroviario",
            date: "01 . 12 . 2025",
            image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80",
            href: "#",
        },
        {
            category: "Mobility",
            title: "Managed lanes: cómo la tarificación dinámica ayuda a descongestionar las autopistas",
            date: "01 . 12 . 2025",
            image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80",
            href: "#",
        },
    ],
};
