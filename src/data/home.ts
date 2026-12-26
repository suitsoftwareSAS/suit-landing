import type { Lang } from "../i18n/translations";
import type { Faq } from "./site";

export const homeFaqs: Record<Lang, Faq[]> = {
  es: [
    {
      question: "¿Qué hace Suit Software?",
      answer:
        "Suit Software es una empresa ecuatoriana que desarrolla software a la medida. Crea productos mínimos viables (MVP), aplicaciones móviles, plataformas web y sistemas para empresas. También desarrolla sus propios productos: Upoints, de fidelización de clientes, y Propi, de administración de condominios.",
    },
    {
      question: "¿Cuánto cuesta desarrollar un software en Ecuador?",
      answer:
        "En 2026, los precios publicados por empresas ecuatorianas van desde unos USD 3.500 para un MVP acotado hasta más de USD 60.000 para una plataforma compleja. El valor depende de las funciones, los tipos de usuario y las integraciones.",
    },
    {
      question: "¿Por qué empezar con un MVP?",
      answer:
        "Porque permite comprobar con usuarios reales si la idea funciona antes de invertir en el producto completo. Si funciona, el MVP es la base sobre la que se sigue construyendo.",
    },
    {
      question: "¿En qué ciudades del Ecuador trabajan?",
      answer:
        "Tenemos oficinas en Loja, Cuenca y Quito, y trabajamos de forma remota con empresas de Guayaquil y de todo el Ecuador.",
    },
    {
      question: "¿Pueden integrar facturación electrónica del SRI?",
      answer:
        "Sí. Propi, nuestro sistema para condominios, ya emite facturación electrónica del SRI, y podemos integrarla en el software de tu empresa.",
    },
  ],
  en: [
    {
      question: "What does Suit Software do?",
      answer:
        "Suit Software is an Ecuadorian company that builds custom software: minimum viable products (MVPs), mobile apps, web platforms and business systems. It also runs its own products: Upoints, for customer loyalty, and Propi, for condominium management.",
    },
    {
      question: "Why start with an MVP?",
      answer:
        "It lets you test an idea with real users before paying for the full product. If it works, the MVP becomes the foundation you keep building on.",
    },
    {
      question: "Where is Suit Software based?",
      answer: "In Ecuador, with offices in Loja, Cuenca and Quito. We work remotely with clients elsewhere, in Spanish and English.",
    },
  ],
};
