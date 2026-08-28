export type Academy = {
  name: string;
  description: string;
  logoUrl?: string;
  brand: { primary: string; light: string };
  websiteUrl: string; // ¡Nueva propiedad agregada!
};

export const academies: Academy[] = [
  {
    name: "Microsoft Learn",
    description: "Plataforma oficial de Microsoft para el desarrollo de habilidades técnicas en sus tecnologías como Azure y Microsoft 365. Ofrece rutas de aprendizaje, módulos interactivos y certificaciones.",
    logoUrl: "/imagenes/logos/logoMicrosoft.png",
    brand: { primary: "#0078D4", light: "#E5F3FC" },
    websiteUrl: "https://learn.microsoft.com/es-mx/training/", // Reemplaza esto con el link real
  },
  {
    name: "Cisco Networking Academy",
    description: "Programa educativo global de Cisco que ofrece formación en redes, ciberseguridad, IoT y habilidades digitales. Prepara a estudiantes para certificaciones como CCNA y fomenta competencias prácticas.",
    logoUrl: "/imagenes/logos/logoCisco.png",
    brand: { primary: "#049FD9", light: "#E4F6FD" },
    websiteUrl: "https://www.netacad.com/",
  },
  {
    name: "Huawei ICT Academy",
    description: "Iniciativa de Huawei que ofrece formación en tecnologías de la información y comunicación, como redes, big data, inteligencia artificial y cloud. Alineada a certificaciones HCIA/HCIP.",
    logoUrl: "/imagenes/logos/logoHuawei.png",
    brand: { primary: "#C7000B", light: "#FBE8E9" },
    websiteUrl: "https://uniportal.huawei.com/uniportal/",
  },
  {
    name: "Oracle Academy",
    description: "Programa educativo de Oracle que proporciona contenido gratuito sobre bases de datos, programación Java, desarrollo en la nube y herramientas empresariales. Incluye acceso a Oracle Cloud.",
    logoUrl: "/imagenes/logos/logoOracle.png",
    brand: { primary: "#C74634", light: "#FBEAE8" },
    websiteUrl: "https://academy.oracle.com/es/",
  },
  {
    name: "IBM SkillsBuild",
    description: "Plataforma gratuita de IBM que proporciona capacitación en habilidades tecnológicas y laborales, incluyendo inteligencia artificial, ciberseguridad, análisis de datos y pensamiento crítico.",
    logoUrl: "/imagenes/logos/logoIBM.png",
    brand: { primary: "#0F62FE", light: "#E8F0FE" },
    websiteUrl: "#",
  },
  {
    name: "Project Management Institute Bolivia",
    description: "Capítulo boliviano del PMI, ofrece formación especializada en dirección de proyectos y certificaciones como PMP. Promueve buenas prácticas en gestión de proyectos a nivel internacional.",
    logoUrl: "/imagenes/logos/logoPMI.png",
    brand: { primary: "#FC4C02", light: "#FFEDE3" },
    websiteUrl: "#",
  },
  {
    name: "Casio Académico Bolivia",
    description: "Programa académico de Casio Bolivia que brinda capacitación a docentes en el uso de calculadoras científicas y gráficas para mejorar la enseñanza de matemáticas y ciencias.",
    logoUrl: "/imagenes/logos/casio.png",
    brand: { primary: "#EA0029", light: "#FDE7EA" },
    websiteUrl: "#",
  },
  {
    name: "EC-Council",
    description: "Consejo Internacional de Consultores de Comercio Electrónico, reconocido por certificaciones como CEH (Certified Ethical Hacker). Brinda formación en ciberseguridad y hacking ético.",
    logoUrl: "/imagenes/logos/logoCouncil.png",
    brand: { primary: "#A6192E", light: "#F7E3E6" },
    websiteUrl: "#",
  },
  {
    name: "Odoo Academy",
    description: "Plataforma educativa de Odoo que ofrece cursos en planificación de recursos empresariales (ERP), ventas, contabilidad, manufactura, inventario, entre otros módulos de gestión empresarial.",
    logoUrl: "/imagenes/logos/logoOdoo.png",
    brand: { primary: "#714B67", light: "#F1E9EF" },
    websiteUrl: "https://www.odoo.com/es_ES",
  },
  {
    name: "Panduit Academy",
    description: "Programa formativo de Panduit que ofrece capacitación técnica en infraestructura física de redes, conectividad, energía, automatización industrial y tecnologías de comunicación.",
    logoUrl: "/imagenes/logos/logoPanduit.png",
    brand: { primary: "#003DA5", light: "#E5EBF7" },
    websiteUrl: "#",
  },
];

// Utilidad para generar IDs limpios para la URL (ej: "Microsoft Learn" -> "microsoft-learn")
export const generateId = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");