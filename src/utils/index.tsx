import { FaLocationDot } from "react-icons/fa6";

export const courses = [
  {
    id: 1,
    icon: "/assets/icons/robot.png",
    title: "Robótica",
    description: "Construa e programe robôs de verdade.",
  },
  {
    id: 2,
    icon: "/assets/icons/ai.png",
    title: "Inteligência Artificial",
    description: "Descubra como as máquinas podem pensar.",
  },
  {
    id: 3,
    icon: "/assets/icons/machine-learning.png",
    title: "Machine Learning",
    description: "Dê inteligência aos sistemas com dados.",
  },
  {
    id: 4,
    icon: "/assets/icons/iot.png",
    title: "Internet das coisas",
    description: "Conecte dispositivos ao mundo digital.",
  },
];

export const plans = [
  {
    id: 1,
    price: "500MZN/Ciclo",
    title: "Programa Curto",
    content: [
      { id: 1, contentDescription: "4-6 semanas(08-12 aulas)" },
      { id: 2, contentDescription: "Aulas Teóricas" },
      { id: 3, contentDescription: "Aulas práticas" },
      { id: 4, contentDescription: "Acesso a 2Kits ABP partilhados" },
    ],
  },
  {
    id: 2,
    title: "Programa Médio",
    price: "700MZN/Ciclo",
    content: [
      { id: 1, contentDescription: "8-10 semanas(16-20 aulas)" },
      { id: 2, contentDescription: "Diagnóstico Digital" },
      { id: 3, contentDescription: "Demo Day" },
      { id: 4, contentDescription: "Relatório individual" },
      { id: 5, contentDescription: "Acesso a 3Kits ABP partilhados" },
      { id: 6, contentDescription: "Acesso a tela interactiva" },
      { id: 7, contentDescription: "Acesso a Tablets Dondza" },
    ],
  },
  {
    id: 3,
    price: "1.200MZN/Mês",
    title: "Programa Anual",
    content: [
      { id: 1, contentDescription: "36-40 semanas(72-80 aulas)" },
      { id: 2, contentDescription: "Tier 1 Fundamentos/scratch" },
      { id: 3, contentDescription: "Tier 2 Arduino/IoT intro." },
      { id: 4, contentDescription: "Tier 2 Python/robótica autónoma" },
      { id: 5, contentDescription: "Feira de robótica" },
      { id: 6, contentDescription: "Acesso a 11 kits ABP" },
      { id: 7, contentDescription: "Actualização regular de Kits ABP" },
    ],
  },
];

export const slides = [
  {
    id: 1,
    title: "Telas Interactivas de Aprendizagem",
    url: "/assets/images/interactive-screens.png",
  },
  {
    id: 2,
    title: "Plataformas Digitais de Programação",
    url: "/assets/images/programming-platform.jpg",
  },
  {
    id: 3,
    title: "Avaliação Digital",
    url: "/assets/images/digital-evaluation.jpg",
  },
  {
    id: 4,
    title: "Kits de Aprendizagem Prática",
    url: "/assets/images/learning-kits.jpg",
  },
];

export const menus = [
  { href: "#home", label: "Home" },
  { href: "#about-us", label: "Sobre o Projecto" },
  { href: "#courses", label: "Cursos" },
  { href: "#plans", label: "Planos" },
  { href: "#benefits", label: "Benefícios" },
];

export const contacts = [
  {
    id: 1,
    label: "Tel",
    value: "+258 86 127 0139",
  },
  {
    id: 2,
    label: "Email",
    value: "contacto@dondzalandia.co.mz",
  },
  {
    id: 3,
    label: "",
    value: "Av. Mao Tse Tung, 392, Bairro Sommerschield",
    icon: <FaLocationDot className="mr-2 text-[var(--main-color)]" />,
  },
];
