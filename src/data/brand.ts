export const BRAND = {
  name: 'Ótica Super Styllo',
  foundedYear: '2017',
  taglineCare: 'Cuidamos da sua visão com carinho',
  taglineLove: 'Cuidamos da sua visão com amor',
  neighborhood: 'Cavaleiro',
  cityState: 'Jaboatão dos Guararapes – PE',
  addressLine: 'Rua Joaquim Tenório da Silva, 322 – Cavaleiro, Jaboatão dos Guararapes – PE',
  cep: 'CEP 54250-310',
  fullAddress:
    'Rua Joaquim Tenório da Silva, 322 – Cavaleiro, Jaboatão dos Guararapes – PE, CEP 54250-310',
  whatsappDisplay: '(81) 98704-2632',
  whatsappPhone: '5581987042632',
  instagramHandle: '@oticasuperstyllo',
  instagramUrl: 'https://www.instagram.com/oticasuperstyllo/',
  googleMapsUrl: 'https://maps.app.goo.gl/PnSQofiKpr7m8tAh6',
  googleReviewUrl:
    'https://search.google.com/local/writereview?placeid=ChIJ5bOz5PsdqwcR7-4s6fKcmfI',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Rua+Joaquim+Tenorio+da+Silva+322+Cavaleiro+Jaboatao+dos+Guararapes+PE+54250310&t=&z=16&ie=UTF8&iwloc=&output=embed',
  logoSrc: '/assets/aistudio/Logo_Festivo__tica_com_Guirlanda_de_Natal_162a3e7e.png',
  scheduleNote: 'Consultas diariamente — confirme os horários disponíveis no WhatsApp.',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://api.whatsapp.com/send?phone=${BRAND.whatsappPhone}&text=${encodeURIComponent(message)}`;
}

export interface ServicePillar {
  number: string;
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
  illustration: 'prescription' | 'sunglasses' | 'contacts' | 'consultation';
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01',
    id: 'oculos-de-grau',
    title: 'Óculos de Grau',
    description:
      'Armações em metal leve, 100% acetato, estilo retrô, gatinho, geométricas, quadradas e linha exclusiva Super Styllo — ajustadas com atenção ao seu formato de rosto.',
    ctaLabel: 'Escolher armação de grau',
    whatsappMessage:
      'Olá! Gostaria de conhecer as opções de óculos de grau e armações disponíveis na Ótica Super Styllo.',
    illustration: 'prescription',
  },
  {
    number: '02',
    id: 'oculos-de-sol',
    title: 'Óculos de Sol',
    description:
      'Proteção visual com estilo e conforto para acompanhar a sua rotina sob a luz do sol, sem abrir mão da leveza e do caimento.',
    ctaLabel: 'Consultar modelos de sol',
    whatsappMessage:
      'Olá! Gostaria de conhecer os modelos de óculos de sol disponíveis na Ótica Super Styllo.',
    illustration: 'sunglasses',
  },
  {
    number: '03',
    id: 'lentes-de-contato',
    title: 'Lentes de Contato',
    description:
      'Praticidade e conforto visual no dia a dia com orientação especializada da nossa equipe para uma adaptação segura.',
    ctaLabel: 'Tirar dúvidas sobre lentes',
    whatsappMessage:
      'Olá! Gostaria de informações e orientação sobre lentes de contato na Ótica Super Styllo.',
    illustration: 'contacts',
  },
  {
    number: '04',
    id: 'consultas-diariamente',
    title: 'Consultas Diariamente',
    description:
      'Atendimento presencial todos os dias em Cavaleiro para cuidar da sua saúde ocular. Confirme os horários disponíveis pelo nosso WhatsApp.',
    ctaLabel: 'Confirmar horários de consulta',
    whatsappMessage:
      'Olá! Gostaria de confirmar os horários disponíveis e agendar uma consulta na Ótica Super Styllo em Cavaleiro.',
    illustration: 'consultation',
  },
];

export interface ShowcaseVideo {
  id: string;
  src: string;
  title: string;
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
  frameDetail: string;
}

export const SHOWCASE_VIDEOS: ShowcaseVideo[] = [
  {
    id: 'video-natal',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-19_at_13.15.45_afdb76b1.mp4',
    title: 'O Brilho do Natal Começa no Olhar',
    description:
      'Novidades em armações translúcidas, acetato com hastes de metal, metal leve e modelos sem aro selecionados para valorizar o seu rosto.',
    ctaLabel: 'Consultar lançamentos no WhatsApp',
    whatsappMessage:
      'Olá! Vi o vídeo da Coleção Especial de Natal no site da Ótica Super Styllo e gostaria de consultar os lançamentos disponíveis.',
    frameDetail: 'Coleção Especial de Natal · Lançamentos',
  },
  {
    id: 'video-retro',
    src: '/videos/video-2-armacao-retro.mp4',
    title: 'Armação Estilo Retrô (100% Acetato)',
    description:
      'Linha Super Styllo em acetato leve nas cores Preta, Tartaruga, Animal Print e Rosê Translúcido.',
    ctaLabel: 'Quero a linha Retrô no WhatsApp',
    whatsappMessage:
      'Olá! Vi o vídeo da armação estilo Retrô em acetato no site da Ótica Super Styllo e gostaria de saber mais.',
    frameDetail: '100% Acetato · Linha Super Styllo',
  },
  {
    id: 'video-vitrine',
    src: '/videos/video-3-vitrine.mp4',
    title: 'Nossa Vitrine em Cavaleiro',
    description:
      'Variedade de armações gatinho, geométricas, quadradas e bicolores selecionadas com carinho.',
    ctaLabel: 'Falar com uma consultora',
    whatsappMessage:
      'Olá! Vi a vitrine de armações no site da Ótica Super Styllo e quero ajuda para escolher a minha.',
    frameDetail: 'Gatinho, geométricas, quadradas e bicolores',
  },
];
