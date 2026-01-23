

export interface HeaderLinkItem {
  text: string;
  link: string;
  newTab?: boolean;
}

export interface HeaderDropdownItem {
  text: string;
  dropdown: HeaderLinkItem[];
}

export type HeaderItem = HeaderLinkItem | HeaderDropdownItem;

const headerConfig: HeaderItem[] = [
  {
    text: "Grupo",
    link: "/grupo",
  },
  {
    text: "Accionistas e Inversores",
    link: "/investors",
  },
  {
    text: "Tecnologías Transformadoras",
    dropdown: [
      {
        text: "Defence",
        link: "/defence",
      },
      {
        text: "Air Traffic",
        link: "/air-traffic",
      },
      {
        text: "Space",
        link: "/space",
      },
      {
        text: "Mobility",
        link: "/mobility",
      },
      {
        text: "IndraMind",
        link: "/indramind",
      },
      {
        text: "Minsait",
        link: "/minsait",
      },
    ],
  },
  {
    text: "Impacto Sostenible",
    link: "/sustainability",
  },
  {
    text: "Talento",
    link: "/careers",
  },
  {
    text: "i2i Blog",
    link: "/blog",
    newTab: true,
  },
  {
    text: "Prensa",
    link: "/press",
  },
];

export default headerConfig;