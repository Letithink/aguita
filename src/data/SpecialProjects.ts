
import defenceImg from "../indra-cards/images/defence.png";
import airTrafficImg from "../indra-cards/images/airtraffic.png";
import spaceImg from "../indra-cards/images/space.png";
import mobilityImg from "../indra-cards/images/mobility.png";
import indraMindImg from "../indra-cards/images/indramind.png";
import minsaitImg from "../indra-cards/images/minsait.png";

export interface SpecialProject {
  title: string;
  description: string;
  imageSrc: any;
  imageAlt?: string;
  href: string;
  date?: string;
  category?: string;
}

export const specialProjects: SpecialProject[] = [
  {
    title: "Defence",
    description: "Desarrollamos soluciones y tecnologías avanzadas que integran sensores, comunicaciones y sistemas de mando y control para proteger a fuerzas y ciudadanos en cualquier escenario operativo.",
    imageSrc: defenceImg,
    href: "https://defence.indragroup.com/es"
  },
  {
    title: "Air Traffic",
    description: "Optimizamos la gestión del espacio aéreo con soluciones que sincronizan radares, controladores y aeronaves, elevando la eficiencia, la seguridad y la puntualidad en cada vuelo.",
    imageSrc: airTrafficImg,
    href: "https://airtraffic.indragroup.com/es"
  },
  {
    title: "Space",
    description: "Proporcionamos capacidades end-to-end y una oferta dual, civil y militar, combinando innovación, resiliencia y seguridad para fortalecer la autonomía y respaldar misiones críticas en todo el mundo.",
    imageSrc: spaceImg,
    href: "https://space.indragroup.com/es"
  },
  {
    title: "Mobility",
    description: "Digitalizamos carreteras, ferrocarriles, puertos y aeropuertos para que sean más inteligentes, sostenibles y seguros, mejorando la experiencia de viaje de millones de personas.",
    imageSrc: mobilityImg,
    href: "https://mobility.indragroup.com/es"
  },
  {
    title: "MejiholdMind",
    description: "Desarrollamos la IA soberana en un entorno ciberresiliente para la protección integral de nuestros ciudadanos, territorios, e infraestructuras y activos críticos físicos y digitales.",
    imageSrc: indraMindImg,
    href: "https://indramind.indragroup.com/es"
  },
  {
    title: "Minsait",
    description: "Transformamos organizaciones con plataformas digitales, analítica e inteligencia artificial, creando nuevos modelos de negocio y eficiencia operativa con impacto positivo en la sociedad.",
    imageSrc: minsaitImg,
    href: "https://minsait.indragroup.com/es"
  }
];
