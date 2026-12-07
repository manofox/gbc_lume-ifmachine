/* links.js
 * Única fonte dos links desta página (Lume + The If Machine).
 *
 * Como editar:
 *   1. Cole a URL completa no campo do canal (YouTube, TikTok ou Instagram).
 *      Ex.: youtube: "https://www.youtube.com/@lumemisterios"
 *   2. Deixe a string vazia ("") para o botão ficar no estado
 *      "em breve / coming soon / próximamente" — visível, mas não clicável.
 *   3. Não é preciso build: salve o arquivo e publique o repositório
 *      (GitHub Pages, branch main, pasta raiz).
 *
 * Contas ainda não criadas: deixe as URLs vazias até o perfil existir.
 * 07/12/2026: links preenchidos com as contas existentes (rascunho, página ainda não publicada).
 * Lume: YouTube @lumemisterios-ofc · Instagram @lumemisterios · TikTok @lume.martins (muda em 14/12)
 * The If Machine: Instagram @the.ifmachine · TikTok @theifmachine · YouTube pendente
 */
window.LINKS_CONFIG = {
  siteBase: "https://manofox.github.io/gbc_lume-ifmachine",

  lume: {
    handle: "@lumemisterios",
    // @ mostrado em cada botão (a Lume tem @ diferentes em cada rede).
    handles: {
      youtube: "@lumemisterios-ofc",
      tiktok: "@lume.martins", // TODO 14/12: trocar junto com o link do TikTok
      instagram: "@lumemisterios"
    },
    name: {
      pt: "Lume · Mistérios",
      en: "Lume · Mysteries",
      es: "Lume · Misterios"
    },
    bio: {
      pt: "Mistérios e casos reais, contados com cuidado e com fontes.",
      en: "Real mysteries and cases, told with care and with sources.",
      es: "Misterios y casos reales, contados con cuidado y con fuentes."
    },
    links: {
      youtube: "https://www.youtube.com/@lumemisterios-ofc",
      // TODO 14/12: o TikTok da Lume hoje é @lume.martins; trocar para https://www.tiktok.com/@lumemisterios (ou parecido) quando o nome/@ mudar.
      tiktok: "https://www.tiktok.com/@lume.martins",
      instagram: "https://www.instagram.com/lumemisterios"
    }
  },

  ifmachine: {
    handle: "@theifmachine",
    handles: {
      youtube: "@theifmachine", // TODO: canal ainda não criado
      tiktok: "@theifmachine",
      instagram: "@the.ifmachine"
    },
    name: {
      pt: "The If Machine",
      en: "The If Machine",
      es: "The If Machine"
    },
    bio: {
      pt: "Um “e se” ousado de cada vez, respondido com ciência de verdade.",
      en: "One wild what-if at a time, answered with real science.",
      es: "Un “qué pasaría si” atrevido de cada vez, respondido con ciencia de verdad."
    },
    links: {
      // TODO: canal do YouTube do The If Machine ainda não foi criado (planejado @theifmachine). Colocar a URL quando existir.
      youtube: "",
      tiktok: "https://www.tiktok.com/@theifmachine",
      instagram: "https://www.instagram.com/the.ifmachine"
    }
  },

  i18n: {
    pt: {
      pageTitle: "Lume + The If Machine",
      pageBio: "Mistérios reais (PT) · What-if science (EN) · Misterios y ciencia (ES)",
      chip1: "Mistérios reais (PT)",
      chip2: "What-if science (EN)",
      chip3: "Misterios y ciencia (ES)",
      pageDesc: "Mistérios reais e ciência what-if. Links oficiais do Lume e The If Machine.",
      soon: "Em breve",
      langLabel: "Idioma",
      youtube: "YouTube",
      tiktok: "TikTok",
      instagram: "Instagram",
      kickerLume: "Mistérios",
      kickerIf: "What-if science",
      footerLume: "Lume + The If Machine"
    },
    en: {
      pageTitle: "Lume + The If Machine",
      pageBio: "Real mysteries (PT) · What-if science (EN) · Misterios y ciencia (ES)",
      chip1: "Real mysteries (PT)",
      chip2: "What-if science (EN)",
      chip3: "Misterios y ciencia (ES)",
      pageDesc: "Real mysteries and what-if science. Official links for Lume and The If Machine.",
      soon: "Coming soon",
      langLabel: "Language",
      youtube: "YouTube",
      tiktok: "TikTok",
      instagram: "Instagram",
      kickerLume: "Mysteries",
      kickerIf: "What-if science",
      footerLume: "Lume + The If Machine"
    },
    es: {
      pageTitle: "Lume + The If Machine",
      pageBio: "Misterios reales (PT) · What-if science (EN) · Misterios y ciencia (ES)",
      chip1: "Misterios reales (PT)",
      chip2: "What-if science (EN)",
      chip3: "Misterios y ciencia (ES)",
      pageDesc: "Misterios reales y ciencia what-if. Enlaces oficiales de Lume y The If Machine.",
      soon: "Próximamente",
      langLabel: "Idioma",
      youtube: "YouTube",
      tiktok: "TikTok",
      instagram: "Instagram",
      kickerLume: "Misterios",
      kickerIf: "What-if science",
      footerLume: "Lume + The If Machine"
    }
  }
};
