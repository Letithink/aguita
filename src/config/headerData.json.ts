

export interface HeaderLinkItem {
  text: string;
  link: string;
  newTab?: boolean;
  megaMenu?: boolean;
}

export interface HeaderDropdownItem {
  text: string;
  dropdown: HeaderLinkItem[];
}

export type HeaderItem = HeaderLinkItem | HeaderDropdownItem;

const headerConfig: HeaderItem[] = [
  {
    text: "Grupo",
    link: "/sobre-el-grupo",
    megaMenu: true,
  },
  {
    text: "Accionistas e Inversores",
    link: "/accionistas-e-inversores",
  },
  {
    text: "Tecnologías Transformadoras",
    link: "/tecnologias-transformadoras",
  },
  {
    text: "Impacto Sostenible",
    link: "/impacto-sostenible",
  },
  {
    text: "Talento",
    link: "/talento",
  },
  {
    text: "i2i Blog",
    link: "/blog",
    newTab: true,
  },
  {
    text: "Prensa",
    link: "/prensa",
  },
];

export default headerConfig;