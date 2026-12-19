import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { getStoreStatus } from './storeHours';

export interface AssistantSecondaryLink {
  label: string;
  url: string;
  kind: 'maps' | 'review';
}

export interface AssistantReply {
  text: string;
  whatsappLabel: string;
  whatsappUrl: string;
  secondaryLink?: AssistantSecondaryLink;
}

export const QUICK_CHIPS = [
  'Horários da loja',
  'Agendar consulta',
  'Armações e modelos',
  'Endereço em Cavaleiro',
] as const;

function normalizeText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function getAssistantReply(rawQuestion: string): AssistantReply {
  const question = rawQuestion.trim();
  const normalized = normalizeText(question);
  const store = getStoreStatus();

  // 1. Atendimento domiciliar / em casa (prioridade alta para não cair em regras genéricas)
  if (
    /(domicilio|domiciliar|em casa|ir em casa|atendimento em casa|levar armacao|levar armacoes|idoso|idosa|mobilidade)/.test(
      normalized,
    )
  ) {
    return {
      text: `Sim! Além do atendimento presencial na nossa loja em Cavaleiro, a ${BRAND.name} também oferece atendimento domiciliar com agendamento prévio. Chame nossa equipe no WhatsApp para combinarmos o melhor dia, horário e confirmar a disponibilidade para o seu endereço.`,
      whatsappLabel: 'Agendar atendimento em casa',
      whatsappUrl: buildWhatsAppUrl(
        'Olá! Gostaria de saber como funciona e agendar um atendimento domiciliar na Ótica Super Styllo.',
      ),
    };
  }

  // 2. Horário de funcionamento / Aberto agora
  if (
    /(horario|horarios|aberto|fechado|funcionamento|horas|que horas|expediente|dia de funcionamento)/.test(
      normalized,
    )
  ) {
    return {
      text: `Status atual em Cavaleiro: ${store.statusLabel} (${store.detailLabel}). Nossos horários oficiais são de Segunda a Sexta das 08:00 às 17:00, e aos Sábados das 08:00 às 15:00 (Domingo: Fechado).`,
      whatsappLabel: 'Confirmar horário no WhatsApp',
      whatsappUrl: buildWhatsAppUrl(
        `Olá! Vim pelo site da Ótica Super Styllo e gostaria de confirmar os horários de atendimento: "${question}"`,
      ),
    };
  }

  // 2. Consultas, exames e horários (nunca inventar horários exatos)
  if (
    /(consulta|exame|agendar|agendamento|horario|horarios|abre|fecha|funcionamento|hoje|amanha|sabado|domingo|dia)/.test(
      normalized,
    )
  ) {
    return {
      text: `Realizamos consultas diariamente na ${BRAND.name}, em Cavaleiro. Para confirmar os horários disponíveis e reservar seu atendimento, fale diretamente com a nossa equipe no WhatsApp.`,
      whatsappLabel: 'Confirmar horário no WhatsApp',
      whatsappUrl: buildWhatsAppUrl(
        `Olá! Vim pelo site da Ótica Super Styllo e tenho esta dúvida: "${question}". Gostaria de confirmar os horários disponíveis para consulta.`,
      ),
    };
  }

  // 3. Lentes de contato
  if (/(lente de contato|lentes de contato|contato|adaptacao)/.test(normalized)) {
    return {
      text: `Trabalhamos com lentes de contato com orientação especializada da nossa equipe para garantir praticidade e conforto visual. Envie sua dúvida no WhatsApp para receber atendimento personalizado.`,
      whatsappLabel: 'Falar sobre lentes no WhatsApp',
      whatsappUrl: buildWhatsAppUrl(
        `Olá! Vim pelo site da Ótica Super Styllo e gostaria de tirar uma dúvida sobre lentes de contato: "${question}"`,
      ),
    };
  }

  // 4. Óculos de sol
  if (/(oculos de sol|solar|sol|escuro)/.test(normalized)) {
    return {
      text: `Temos modelos de óculos de sol selecionados para oferecer proteção visual com conforto e estilo no dia a dia. Podemos mostrar as opções disponíveis agora pelo WhatsApp.`,
      whatsappLabel: 'Ver óculos de sol no WhatsApp',
      whatsappUrl: buildWhatsAppUrl(
        `Olá! Vim pelo site da Ótica Super Styllo e gostaria de conhecer os modelos de óculos de sol. Minha mensagem: "${question}"`,
      ),
    };
  }

  // 5. Armações e modelos de grau
  if (
    /(armacao|armacoes|modelo|modelos|grau|oculos|metal|acetato|retro|gatinho|geometrica|quadrada|bicolor|tartaruga|animal|rose|vitrine)/.test(
      normalized,
    )
  ) {
    return {
      text: `Trabalhamos com armações de grau em metal leve (tons dourado, rosé e grafite), linha Retrô 100% acetato Super Styllo (Preta, Tartaruga, Animal Print e Rosê Translúcido), além de modelos gatinho, geométricos, quadrados e bicolores. Você pode assistir aos vídeos na nossa vitrine acima ou pedir fotos pelo WhatsApp.`,
      whatsappLabel: 'Conhecer armações no WhatsApp',
      whatsappUrl: buildWhatsAppUrl(
        `Olá! Vim pelo site da Ótica Super Styllo e quero ajuda para escolher minha armação: "${question}"`,
      ),
    };
  }

  // 6. Endereço e localização (com link oficial do Google Maps)
  if (
    /(endereco|onde fica|localizacao|mapa|maps|cavaleiro|jaboatao|rua|cep|como chegar|loja)/.test(
      normalized,
    )
  ) {
    return {
      text: `Nossa ótica fica na ${BRAND.fullAddress}. Cuidamos da sua visão em Cavaleiro desde ${BRAND.foundedYear}. Você pode abrir a rota oficial direto no Google Maps abaixo:`,
      secondaryLink: {
        label: 'Abrir no Google Maps',
        url: BRAND.googleMapsUrl,
        kind: 'maps',
      },
      whatsappLabel: 'Pedir orientação no WhatsApp',
      whatsappUrl: buildWhatsAppUrl(
        `Olá! Vi o endereço da Ótica Super Styllo em Cavaleiro no site e gostaria de falar com a equipe: "${question}"`,
      ),
    };
  }

  // 7. Valores / orçamento (nunca inventar preços)
  if (/(preco|valor|quanto|custa|orcamento|pagamento|cartao|pix|parcela)/.test(normalized)) {
    return {
      text: `Para passar as informações certinhas de acordo com a armação escolhida e a sua receita, nossa equipe faz o atendimento direto pelo WhatsApp, sem compromisso.`,
      whatsappLabel: 'Solicitar informações no WhatsApp',
      whatsappUrl: buildWhatsAppUrl(
        `Olá! Vim pelo site da Ótica Super Styllo e gostaria de tirar uma dúvida sobre opções e atendimento: "${question}"`,
      ),
    };
  }

  // 8. Contato / Instagram / WhatsApp
  if (/(whatsapp|telefone|numero|contato|instagram|insta|redes)/.test(normalized)) {
    return {
      text: `Nosso WhatsApp oficial é ${BRAND.whatsappDisplay} e nosso Instagram é ${BRAND.instagramHandle}. Será um prazer atender você.`,
      whatsappLabel: 'Abrir conversa no WhatsApp',
      whatsappUrl: buildWhatsAppUrl(
        `Olá! Vim pelo site da Ótica Super Styllo: "${question}"`,
      ),
    };
  }

  // 9. Resposta padrão institucional (sem inventar dados)
  return {
    text: `Na ${BRAND.name}, cuidamos da sua visão com carinho desde ${BRAND.foundedYear} em Cavaleiro, Jaboatão dos Guararapes. Oferecemos óculos de grau, óculos de sol, lentes de contato e consultas diariamente. Clique abaixo para enviar sua dúvida diretamente para nossa equipe no WhatsApp.`,
    whatsappLabel: 'Enviar dúvida no WhatsApp',
    whatsappUrl: buildWhatsAppUrl(
      `Olá! Vim pelo site da Ótica Super Styllo e gostaria de ajuda com a seguinte dúvida: "${question}"`,
    ),
  };
}
