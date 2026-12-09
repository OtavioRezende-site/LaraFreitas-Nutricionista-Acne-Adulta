


import areaClinicaImg from './assets/images/area_nutricao_clinica_1796674476866.jpg';
import areaEsportivaImg from './assets/images/area_nutricao_esportiva_1796674476977.jpg';
import areaOrganizacaoImg from './assets/images/hero_nutrition_editorial_1796668997777.jpg';
import diferenciaisImg from './assets/images/sports_nutrition_flatlay_1796668999341.jpg';
import modalidadePresencialImg from './assets/images/consultation_space_detail_1796668998855.jpg';
import modalidadeOnlineImg from './assets/images/modalidade_online_editorial_1796674477885.jpg';
import localizacaoAmbienteImg from './assets/images/localizacao_ambiente_ilustrativo_1796674478036.jpg';

export type SectionKey =
  | 'presentation'
  | 'areas'
  | 'steps'
  | 'differentials'
  | 'modalities'
  | 'plans'
  | 'testimonials'
  | 'preContact'
  | 'faq'
  | 'location'
  | 'finalCta';

export interface NavItemConfig {
  label: string;
  href: string;
  sectionKey?: SectionKey;
}

export interface HeroVideoSource {
  mp4Url?: string;
  webmUrl?: string;
  aspectRatio: '16:9' | '9:16';
}

export interface SiteConfig {
  professional: {
    name: string;
    shortName: string;
    title: string;
    registration?: string;
    cityTag: string;
    bio: {
      eyebrow: string;
      heading: string;
      lead: string;
      paragraphs: string[];
      pillars: Array<{
        label: string;
        description: string;
      }>;
    };
    portrait: {
      src: string;
      alt: string;
      objectPosition: string;
      caption: string;
    };
  };
  brand: {
    logo: {
      wordmark: string;
      monogram: string;
      descriptor: string;
    };
    colors: {
      warmWhite: string;
      deepGreen: string;
      supportSand: string;
      darkText: string;
      lightGreen: string;
    };
    fonts: {
      serif: string;
      sans: string;
    };
  };
  hero: {
    identification: string;
    headline: string;
    subheadline: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    videos: {
      enabled: boolean;
      concept: string;
      desktop: HeroVideoSource;
      mobile: HeroVideoSource;
    };
    covers: {
      desktopSrc: string;
      desktopAlt: string;
      mobileSrc: string;
      mobileAlt: string;
    };
    framing: {
      desktopObjectPosition: string;
      mobileObjectPosition: string;
    };
  };
  content: {
    areas: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: string;
        number: string;
        title: string;
        shortDescription: string;
        details: string;
        focusPoints: string[];
        image: {
          src: string;
          alt: string;
          objectPosition: string;
        };
      }>;
    };
    steps: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        step: string;
        title: string;
        description: string;
      }>;
    };
    differentials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      image: {
        src: string;
        alt: string;
        objectPosition: string;
      };
      items: Array<{
        number: string;
        title: string;
        description: string;
      }>;
    };
    modalities: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: 'presencial' | 'online';
        enabled: boolean;
        label: string;
        title: string;
        description: string;
        ctaLabel: string;
        image: {
          src: string;
          alt: string;
          objectPosition: string;
        };
      }>;
    };
    plans: {
      eyebrow: string;
      title: string;
      subtitle: string;
      illustrativeNote: string;
      featureCatalog: Array<{
        id: string;
        label: string;
      }>;
      items: Array<{
        id: string;
        name: string;
        purpose: string;
        price: string;
        priceNote: string;
        description: string;
        highlight?: boolean;
        includedFeatureIds: string[];
        ctaLabel: string;
      }>;
    };
    testimonials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        id: string;
        author: string;
        context: string;
        quote: string;
      }>;
    };
    preContact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      stepTitles: [string, string, string];
      objectives: string[];
      modalityOptions: string[];
      periodOptions: string[];
      demoNotice: string;
      labels: {
        back: string;
        next: string;
        finish: string;
        edit: string;
        copy: string;
        copied: string;
        whatsapp: string;
        nameLabel: string;
        namePlaceholder: string;
        notesLabel: string;
        notesPlaceholder: string;
        planPrefix: string;
      };
    };
    faq: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: Array<{
        question: string;
        answer: string;
      }>;
    };
    finalCta: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
      href: string;
    };
  };
  contact: {
    whatsapp: {
      number: string;
      display: string;
      defaultMessage: string;
      baseUrl: string;
    };
    instagram: {
      handle: string;
      url: string;
    };
    email: {
      address: string;
      mailto: string;
    };
    hours: string;
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressConfirmed: boolean;
    demoTitle: string;
    demoSubtitle: string;
    demoMapLabel: string;
    clinicName: string;
    address: {
      street: string;
      complement: string;
      cityState: string;
      zipCode: string;
    };
    reference: string;
    image: {
      src: string;
      alt: string;
      caption: string;
    };
    map: {
      center: { lat: number; lng: number } | null;
      zoom: number;
      demoCenter: { lat: number; lng: number };
      demoZoom: number;
      mapId: string;
    };
    routeLinks: Array<{
      id: 'google-maps' | 'waze';
      label: string;
      url: string;
    }>;
  };
  settings: {
    demoMode: boolean;
    demoNotice: string;
    demoActionNotices: {
      whatsapp: string;
      instagram: string;
      maps: string;
    };
    headerCtaLabel: string;
    navigation: NavItemConfig[];
    sections: Record<SectionKey, boolean>;
  };
}

export function buildWhatsAppUrl(rawNumber: string, message?: string): string {
  const digits = rawNumber.replace(/\D/g, '');
  if (!digits) return '';
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const siteConfig: SiteConfig = {
  professional: {
    name: 'Lara Freitas',
    shortName: 'Lara Freitas',
    title: 'Nutricionista em Saúde da Mulher e Acne Adulta',
    registration: '',
    cityTag: 'São Paulo · Atendimento on-line',
    bio: {
      eyebrow: 'Apresentação',
      heading: 'Conheça Lara Freitas',
      lead: 'Um olhar para as causas da acne adulta — ciclo, estresse e inflamação — com uma alimentação possível na rotina.',
      paragraphs: [
        'Sou nutricionista em São Paulo e atendo on-line mulheres de todo o Brasil. Meu trabalho é ajudar quem convive com acne adulta a entender o que está por trás da pele — e não apenas tratar o sintoma.',
        'Falo muito sobre ciclo menstrual, estresse e inflamação porque é ali, nas causas internas, que a acne costuma começar. No Instagram, compartilho o que aprendo na prática, com leveza e sem terrorismo nutricional. Também criei o Clube Delas, uma comunidade no WhatsApp, e um canal no YouTube sobre as causas internas da acne.',
      ],
      pillars: [
        {
          label: 'Causa, não sintoma',
          description: 'Investigação das causas internas da acne: ciclo menstrual, estresse e inflamação.',
        },
        {
          label: 'Ciclo menstrual',
          description: 'A pele muda ao longo do ciclo — entender o seu ciclo ajuda a prever as crises.',
        },
        {
          label: 'Rotina real',
          description: 'Planos possíveis de manter, sem dietas restritivas e sem culpa.',
        },
      ],
    },
    portrait: {
      src: 'https://scontent-gig4-2.cdninstagram.com/v/t51.2885-19/466803337_581234694392862_3903071827414701539_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=100&_nc_map=urlgen_bucketless&ig_cache_key=GIna0hsejH0-oRACAONV480lfyo2bkULAAAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=es3WV1HTETUQ7kNvwEX_9ld&_nc_oc=AdpPPlJy1oao34rx7O69L29lWhbLgKpmpfxNN7NmJWaa2GOTlAShHom3_52mY8uRYAsDSJUbHTVuLvKkTPoO4XQA&_nc_zt=24&_nc_ht=scontent-gig4-2.cdninstagram.com&_nc_ss=7b7a8&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQXbb1rzkEEthRXAVlXjau5-4CpAzyoKEj-Gg76TqL5GwQ&oe=6B1F3E33',
      alt: 'Retrato oficial de Lara Freitas, nutricionista — foto de perfil do Instagram @larafreitasnutricionista.',
      objectPosition: '50% 30%',
      caption: 'Lara Freitas · Nutricionista em Saúde da Mulher e Acne Adulta',
    },
  },
  brand: {
    logo: {
      wordmark: 'Lara Freitas',
      monogram: 'LF',
      descriptor: 'Nutricionista em Saúde da Mulher e Acne Adulta',
    },
    colors: {
      warmWhite: '#F7F5EF',
      deepGreen: '#183D32',
      supportSand: '#B6A58A',
      darkText: '#202A25',
      lightGreen: '#E6EDE6',
    },
    fonts: {
      serif: '"Cormorant Garamond", Georgia, serif',
      sans: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
    },
  },
  hero: {
    identification: 'Lara Freitas • Nutricionista em Saúde da Mulher e Acne Adulta',
    headline: 'Acne adulta tem causa. E dá para tratar pela alimentação.',
    subheadline:
      'Acompanhamento on-line para mulheres que já tentaram de tudo para a pele e querem entender o que está por trás da acne — ciclo, estresse e inflamação — com um plano alimentar possível na rotina.',
    primaryCta: {
      label: 'Agendar minha consulta',
      href: '#pre-contato',
    },
    secondaryCta: {
      label: 'Conheça o acompanhamento',
      href: '#etapas',
    },
    videos: {
      enabled: false,
      concept:
        'Vídeo do hero desativado: as URLs diretas de vídeo do Pexels não carregaram na verificação (ERR_INVALID_RESPONSE, 09/12/2026); o hero usa a imagem de capa.',
      desktop: {
        mp4Url: '',
        webmUrl: '',
        aspectRatio: '16:9',
      },
      mobile: {
        mp4Url: '',
        webmUrl: '',
        aspectRatio: '9:16',
      },
    },
    covers: {
      desktopSrc: areaOrganizacaoImg,
      desktopAlt:
        'Ingredientes frescos em tigelas de cerâmica com ervas aromáticas e linho sobre mesa iluminada.',
      mobileSrc: diferenciaisImg,
      mobileAlt:
        'Refeição natural colorida servida em prato de cerâmica sobre pedra clara sob luz suave.',
    },
    framing: {
      desktopObjectPosition: '50% 45%',
      mobileObjectPosition: '50% 35%',
    },
  },
  content: {
    areas: {
      eyebrow: 'Áreas de atuação',
      title: 'Frentes de cuidado para a pele e o ciclo.',
      subtitle:
        'Selecione uma área para conhecer o foco das orientações e como o planejamento se adapta a cada demanda.',
      items: [
        {
          id: 'nutricao-clinica',
          number: '01',
          title: 'Acne Adulta',
          shortDescription:
            'Para quem já testou cremes e tratamentos e a acne sempre volta: investigamos as causas internas e tratamos pela alimentação.',
          details:
            'Avaliação cuidadosa da história da acne, do ciclo menstrual, do estresse e da inflamação para estruturar orientações alimentares compatíveis com o tratamento das causas.',
          focusPoints: [
            'Acne na fase adulta',
            'Causas internas da acne',
            'Ciclo menstrual e pele',
          ],
          image: {
            src: areaClinicaImg,
            alt: 'Caderno de anotações, xícara de chá e ramos de oliveira sobre mesa clara sob luz da manhã.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'nutricao-esportiva',
          number: '02',
          title: 'Saúde da Mulher e Ciclo Menstrual',
          shortDescription:
            'A pele muda ao longo do ciclo. Entender o seu ciclo ajuda a prever as crises e a ajustar a alimentação em cada fase.',
          details:
            'Organização da alimentação conforme as fases do ciclo, com atenção à TPM e aos sintomas que aparecem em cada fase.',
          focusPoints: [
            'Ciclo menstrual',
            'TPM e pele',
            'Exames e sintomas',
          ],
          image: {
            src: areaEsportivaImg,
            alt: 'Tigela artesanal com iogurte, frutas frescas, sementes e garrafa de água sobre pedra natural.',
            objectPosition: '50% 50%',
          },
        },
        {
          id: 'organizacao-alimentar',
          number: '03',
          title: 'Desinflamar',
          shortDescription:
            'Uma alimentação anti-inflamatória, sem terrorismo nutricional: comida de verdade, na medida da sua rotina.',
          details:
            'Construção de combinações simples e de um cardápio possível, com comida de verdade e sem listas de proibidos.',
          focusPoints: [
            'Alimentação anti-inflamatória',
            'Comida de verdade',
            'Sem dietas restritivas',
          ],
          image: {
            src: areaOrganizacaoImg,
            alt: 'Ingredientes frescos em tigelas de cerâmica com ervas aromáticas e linho sobre mesa iluminada.',
            objectPosition: '50% 50%',
          },
        },
      ],
    },
    steps: {
      eyebrow: 'Como funciona',
      title: 'Quatro etapas que organizam todo o acompanhamento.',
      subtitle:
        'Um processo transparente, conduzido com calma para que você entenda o porquê de cada escolha desde o início.',
      items: [
        {
          step: '01',
          title: 'Primeiro contato',
          description:
            'Alinhamento inicial pelo WhatsApp ou pelo pré-contato para entender seu objetivo, sua história com a acne e sua disponibilidade.',
        },
        {
          step: '02',
          title: 'Consulta on-line e compreensão da rotina',
          description:
            'Conversa atenta sobre hábitos, ciclo menstrual, estresse, exames e o que você já tentou para a pele.',
        },
        {
          step: '03',
          title: 'Planejamento alimentar',
          description:
            'Elaboração de um plano individualizado com opções factíveis, equivalências e orientações diretas ao seu dia a dia.',
        },
        {
          step: '04',
          title: 'Acompanhamento e ajustes',
          description:
            'Revisão periódica para avaliar como o plano funcionou na prática e recalibrar o que for necessário.',
        },
      ],
    },
    differentials: {
      eyebrow: 'Diferenciais',
      title: 'Cuidado com a causa, sem fórmulas prontas.',
      subtitle:
        'Cada decisão dentro da consulta prioriza viabilidade e respeito ao seu momento atual.',
      image: {
        src: modalidadeOnlineImg,
        alt: 'Mesa organizada com notebook e caderno para atendimento nutricional on-line.',
        objectPosition: '50% 50%',
      },
      items: [
        {
          number: '01',
          title: 'Investigação das causas',
          description:
            'Antes de qualquer plano, buscamos entender o que está por trás da acne: ciclo, estresse, inflamação e rotina.',
        },
        {
          number: '02',
          title: 'Sem terrorismo nutricional',
          description:
            'Nada de listas de proibidos: você aprende a montar refeições anti-inflamatórias com comida de verdade.',
        },
        {
          number: '03',
          title: 'Acompanhamento próximo',
          description:
            'Os retornos observam como a sua pele responde ao plano, com ajustes no ritmo possível para você.',
        },
      ],
    },
    modalities: {
      eyebrow: 'Atendimento',
      title: 'Atendimento on-line, de onde você estiver.',
      subtitle:
        'Consulta por videochamada, com a mesma escuta e o mesmo cuidado — para mulheres de todo o Brasil.',
      items: [
        {
          id: 'presencial',
          enabled: false,
          label: 'Encontro em consultório',
          title: 'Atendimento presencial',
          description:
            'Consulta realizada pessoalmente em ambiente acolhedor e reservado, permitindo conversa aprofundada e acompanhamento presencial conforme a necessidade.',
          ctaLabel: 'Tenho interesse no presencial',
          image: {
            src: modalidadePresencialImg,
            alt: 'Imagem ilustrativa de sala acolhedora preparada para atendimento nutricional presencial.',
            objectPosition: '50% 45%',
          },
        },
        {
          id: 'online',
          enabled: true,
          label: 'Videochamada de onde estiver',
          title: 'Atendimento on-line',
          description:
            'Encontro por vídeo com escuta atenta à sua história, ao ciclo e à rotina, ideal para quem busca praticidade sem abrir mão de um plano individualizado.',
          ctaLabel: 'Tenho interesse no on-line',
          image: {
            src: modalidadeOnlineImg,
            alt: 'Imagem ilustrativa de mesa organizada com notebook e caderno para atendimento nutricional online.',
            objectPosition: '50% 50%',
          },
        },
      ],
    },
    plans: {
      eyebrow: 'Planos de acompanhamento',
      title: 'Três formatos para o seu momento de cuidado.',
      subtitle:
        'Compare o que está incluído em cada etapa — do planejamento inicial ao suporte continuado.',
      illustrativeNote:
        'Os formatos abaixo são ilustrativos e serão confirmados com a nutricionista. Valores e formas de pagamento são apresentados durante o primeiro contato no WhatsApp — nenhum preço foi definido para esta prévia.',
      featureCatalog: [
        {
          id: 'avaliacao-completa',
          label: 'Consulta detalhada de rotina, ciclo, pele e objetivos',
        },
        {
          id: 'plano-individualizado',
          label: 'Plano alimentar individualizado com substituições',
        },
        {
          id: 'guia-organizacao',
          label: 'Guia prático de compras e organização semanal',
        },
        {
          id: 'material-digital',
          label: 'Material digital de apoio após a consulta',
        },
        {
          id: 'retorno-ajustes',
          label: 'Consultas de retorno para revisão e ajustes',
        },
        {
          id: 'canal-duvidas',
          label: 'Canal de dúvidas entre consultas em dias úteis',
        },
        {
          id: 'estrategia-treinos',
          label: 'Ajustes do plano conforme as fases do ciclo',
        },
        {
          id: 'readequacoes-ciclo',
          label: 'Acompanhamento contínuo da pele e da rotina',
        },
      ],
      items: [
        {
          id: 'acompanhamento-inicial',
          name: 'Consulta Avulsa On-line',
          purpose: 'Ponto de partida',
          price: 'Sob consulta',
          priceNote: 'Valores apresentados no primeiro contato',
          description:
            'Ponto de partida para entender as causas da sua acne e sair com um plano alimentar claro e aplicável.',
          includedFeatureIds: [
            'avaliacao-completa',
            'plano-individualizado',
            'guia-organizacao',
            'material-digital',
          ],
          ctaLabel: 'Quero a consulta avulsa',
        },
        {
          id: 'acompanhamento-intermediario',
          name: 'Acompanhamento 12 Semanas',
          purpose: 'Consolidação prática',
          price: 'Sob consulta',
          priceNote: 'Valores apresentados no primeiro contato',
          description:
            'Para acompanhar a sua pele ao longo de três ciclos, revisar as dificuldades da rotina e calibrar o plano.',
          includedFeatureIds: [
            'avaliacao-completa',
            'plano-individualizado',
            'guia-organizacao',
            'material-digital',
            'retorno-ajustes',
            'canal-duvidas',
          ],
          ctaLabel: 'Quero o acompanhamento de 12 semanas',
        },
        {
          id: 'acompanhamento-avancado',
          name: 'Acompanhamento Contínuo',
          purpose: 'Suporte completo em ciclos',
          price: 'Sob consulta',
          priceNote: 'Valores apresentados no primeiro contato',
          description:
            'Para quem busca cuidado de longo prazo, com ajustes recorrentes e suporte próximo em todas as fases.',
          highlight: true,
          includedFeatureIds: [
            'avaliacao-completa',
            'plano-individualizado',
            'guia-organizacao',
            'material-digital',
            'retorno-ajustes',
            'canal-duvidas',
            'estrategia-treinos',
            'readequacoes-ciclo',
          ],
          ctaLabel: 'Quero o acompanhamento contínuo',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Depoimentos',
      title: 'Relatos de pacientes',
      subtitle:
        'Espaço reservado para depoimentos reais e devidamente autorizados.',
      items: [],
    },
    preContact: {
      eyebrow: 'Pré-contato',
      title: 'Prepare seu pedido de agendamento em três passos.',
      subtitle:
        'Responda às três perguntas rápidas para organizar sua mensagem antes de conversar.',
      stepTitles: [
        'Qual é o principal objetivo do contato?',
        'Qual modalidade você prefere?',
        'Qual é o melhor período para retorno?',
      ],
      objectives: [
        'Acne adulta',
        'Saúde da mulher e ciclo menstrual',
        'Desinflamar',
        'Outro objetivo',
      ],
      modalityOptions: [
        
        'Atendimento on-line',
        'Ainda estou avaliando',
      ],
      periodOptions: ['Manhã', 'Tarde', 'Início da noite'],
      demoNotice:
        'Seus dados são usados apenas para organizar a sua mensagem no WhatsApp. Nenhuma informação é enviada sem a sua confirmação.',
      labels: {
        back: 'Voltar',
        next: 'Avançar',
        finish: 'Ver mensagem organizada',
        edit: 'Alterar escolhas',
        copy: 'Copiar prévia',
        copied: 'Prévia copiada',
        whatsapp: 'Abrir no WhatsApp',
        nameLabel: 'Seu nome (opcional)',
        namePlaceholder: 'Como gostaria de ser chamado(a)',
        notesLabel: 'Algo breve que queira acrescentar (opcional)',
        notesPlaceholder: 'Ex.: o que você já tentou para a pele e o que gostaria de mudar.',
        planPrefix: 'Modalidade consultada',
      },
    },
    faq: {
      eyebrow: 'Dúvidas frequentes',
      title: 'Perguntas sobre o atendimento.',
      subtitle:
        'Esclarecimentos diretos sobre a consulta on-line, a acne adulta e o acompanhamento.',
      items: [
        {
          question: 'A consulta é on-line?',
          answer:
            'Sim. O atendimento é 100% on-line, por videochamada — você pode estar em qualquer lugar do Brasil.',
        },
        {
          question: 'Você atende só quem tem acne?',
          answer:
            'A acne adulta é o meu foco, junto com saúde da mulher e ciclo menstrual. Se a sua queixa é outra, me chame no WhatsApp e vemos se faz sentido.',
        },
        {
          question: 'Preciso de exames para começar?',
          answer:
            'Não é obrigatório. Se você já tiver exames recentes, traga para a consulta — eles ajudam a entender as causas. Se não tiver, começamos pela sua história e rotina.',
        },
        {
          question: 'O plano é uma dieta restritiva?',
          answer:
            'Não. O trabalho é construir uma alimentação anti-inflamatória e possível na sua rotina, sem terrorismo nutricional.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'Próximo passo',
      title: 'Quer entender o que está por trás da sua acne?',
      subtitle:
        'Organize seu contato inicial de forma simples e me conte a sua história no WhatsApp.',
      ctaLabel: 'Agendar minha consulta',
      href: '#pre-contato',
    },
  },
  contact: {
    whatsapp: {
      number: '5524992320938',
      display: '(24) 99232-0938',
      defaultMessage:
        'Olá, Lara! Vi seu trabalho no Instagram e gostaria de saber mais sobre o acompanhamento para acne adulta.',
      baseUrl: '',
    },
    instagram: {
      handle: '@larafreitasnutricionista',
      url: 'https://www.instagram.com/larafreitasnutricionista/',
    },
    email: {
      address: '',
      mailto: '',
    },
    hours: 'Atendimento on-line · horários a combinar pelo WhatsApp',
  },
  location: {
    eyebrow: 'Localização',
    title: 'Espaço de atendimento presencial.',
    subtitle:
      'Estrutura preparada para exibir endereço completo, fotografia do local, mapa interativo e links de rota quando configurados.',
    addressConfirmed: false,
    demoTitle: 'Localização demonstrativa — endereço configurável',
    demoSubtitle:
      'No ambiente demonstrativo, nenhum endereço real é atribuído. Ao personalizar este modelo, insira aqui o endereço confirmado do consultório para ativar o mapa e as rotas.',
    demoMapLabel:
      'Mapa interativo do Google Maps (visualização regional demonstrativa até a confirmação do endereço)',
    clinicName: '',
    address: {
      street: '',
      complement: '',
      cityState: '',
      zipCode: '',
    },
    reference: '',
    image: {
      src: localizacaoAmbienteImg,
      alt: 'Imagem ilustrativa de recepção tranquila com parede verde profunda, madeira clara e iluminação natural.',
      caption: 'Fotografia ilustrativa de ambientação.',
    },
    map: {
      center: null,
      zoom: 16,
      demoCenter: { lat: -14.235, lng: -51.9253 },
      demoZoom: 4,
      mapId: 'DEMO_MAP_ID',
    },
    routeLinks: [
      {
        id: 'google-maps',
        label: 'Google Maps',
        url: '',
      },
      {
        id: 'waze',
        label: 'Waze',
        url: '',
      },
    ],
  },
  settings: {
    demoMode: false,
    demoNotice: ' ',
    demoActionNotices: {
      whatsapp:
        '',
      instagram:
        '',
      maps:
        'Nenhum endereço foi confirmado para esta prévia; as rotas serão ativadas após a confirmação do endereço.',
    },
    headerCtaLabel: 'Agendar consulta',
    navigation: [
      { label: 'Sobre', href: '#apresentacao', sectionKey: 'presentation' },
      { label: 'Acompanhamento', href: '#etapas', sectionKey: 'steps' },
      { label: 'Atendimento', href: '#modalidades', sectionKey: 'modalities' },
      { label: 'Contato', href: '#pre-contato', sectionKey: 'preContact' },
    ],
    sections: {
      presentation: true,
      areas: true,
      steps: true,
      differentials: true,
      modalities: true,
      plans: true,
      testimonials: false,
      preContact: true,
      faq: true,
      location: false,
      finalCta: true,
    },
  },
};
