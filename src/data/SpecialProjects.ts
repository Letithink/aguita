
export interface SpecialProject {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
  href: string;
  date?: string;
  category?: string;
}

export const specialProjects: SpecialProject[] = [
  {
    title: "Indra Group en la red de transporte público de Londres",
    description: "TfL ha adjudicado a Indra Group el proyecto para gestionar los sistemas de ticketing y control de acceso en toda la red de transporte público de Londres por un importe cerca de 1.000 millones de euros.",
    imageSrc: "/images/projects/london-transport.jpg",
    href: "/noticias/indra-group-london-transport",
    date: "06 Enero 2026",
    category: "Movilidad"
  },
  {
    title: "Indra Group sustituirá los radares de la FAA (EE.UU.)",
    description: "La Administración Federal de Aviación (FAA) le ha adjudicado un contrato de 342 millones de dólares para la fabricación de radares de vigilancia del tráfico aéreo de próxima generación.",
    imageSrc: "/images/projects/faa-radars.jpg",
    href: "/noticias/indra-group-faa-radars",
    date: "06 Enero 2026",
    category: "Defensa"
  },
  {
    title: "Zelenski visita Indra Group para conocer nuestras tecnologías de defensa",
    description: "El presidente de Ucrania conoció de primera mano nuestros radares avanzados, sistemas de defensa aérea y antidrón, entre otros.",
    imageSrc: "/images/projects/zelenski-visit.jpg",
    href: "/noticias/zelenski-visita-indra",
    date: "05 Enero 2026",
    category: "Defensa"
  }
];