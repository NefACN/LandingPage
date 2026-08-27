export type Academy = {
  name: string;
  description: string;
  logoUrl?: string;
  brand: { primary: string; light: string };
};

export const academies: Academy[] = [
  {
    name: "Microsoft Learn",
    description:
      "Plataforma oficial de Microsoft para el desarrollo de habilidades técnicas en sus tecnologías como Azure y Microsoft 365.",
    logoUrl: "/imagenes/logos/logoMicrosoft.png",
    brand: { primary: "#0078D4", light: "#E5F3FC" },
  },
  {
    name: "Cisco Networking Academy",
    description:
      "Programa educativo global de Cisco que ofrece formación en redes, ciberseguridad, IoT y habilidades digitales.",
    logoUrl: "/imagenes/logos/logoCisco.png",
    brand: { primary: "#049FD9", light: "#E4F6FD" },
  },
  {
    name: "Huawei ICT Academy",
    description:
      "Iniciativa de Huawei que ofrece formación en tecnologías de la información y comunicación, como redes, big data, inteligencia artificial y cloud.",
    logoUrl: "/imagenes/logos/logoHuawei.png",
    brand: { primary: "#C7000B", light: "#FBE8E9" },
  },
  {
    name: "Oracle Academy",
    description:
      "Programa educativo de Oracle que proporciona formación en bases de datos, programación Java, desarrollo en la nube y herramientas empresariales.",
    logoUrl: "/imagenes/logos/logoOracle.png",
    brand: { primary: "#C74634", light: "#FBEAE8" },
  },
  {
    name: "IBM SkillsBuild",
    description:
      "Plataforma gratuita de IBM que proporciona capacitación en habilidades tecnológicas y laborales, incluyendo inteligencia artificial, ciberseguridad y análisis de datos.",
    logoUrl: "/imagenes/logos/logoIBM.png",
    brand: { primary: "#0F62FE", light: "#E8F0FE" },
  },
  {
    name: "Project Management Institute Bolivia",
    description:
      "Capítulo boliviano del PMI que ofrece formación especializada en dirección de proyectos y certificaciones como PMP.",
    logoUrl: "/imagenes/logos/logoPMI.png",
    brand: { primary: "#FC4C02", light: "#FFEDE3" },
  },
  {
    name: "Casio Académico Bolivia",
    description:
      "Programa académico de Casio Bolivia que brinda capacitación a docentes en el uso de calculadoras científicas y gráficas.",
    logoUrl: "/logos/casio-academico-bolivia.svg",
    brand: { primary: "#EA0029", light: "#FDE7EA" },
  },
  {
    name: "EC-Council",
    description:
      "Organización reconocida por certificaciones como CEH, con formación especializada en ciberseguridad y hacking ético.",
    logoUrl: "/imagenes/logos/logoCouncil.png",
    brand: { primary: "#A6192E", light: "#F7E3E6" },
  },
  {
    name: "Odoo Academy",
    description:
      "Plataforma educativa de Odoo que ofrece formación en planificación de recursos empresariales y gestión empresarial.",
    logoUrl: "/imagenes/logos/logoOdoo.png",
    brand: { primary: "#714B67", light: "#F1E9EF" },
  },
  {
    name: "Panduit Academy",
    description:
      "Programa formativo de Panduit que ofrece capacitación técnica en infraestructura de redes, conectividad y tecnologías de comunicación.",
    logoUrl: "/imagenes/logos/logoPanduit.png",
    brand: { primary: "#003DA5", light: "#E5EBF7" },
  },
];