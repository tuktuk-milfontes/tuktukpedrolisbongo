import { LanguageCode, SiteDictionary } from '../types/site';

export const TRANSLATIONS: Record<LanguageCode, SiteDictionary> = {
  pt: {
    meta: {
      title: 'Tuktukpedrolisbon — Lisbon Premium Private Tours',
      description:
        'Passeios privados de TukTuk em Lisboa com guia local certificado (RNAAT 67/2026). Alfama, Mouraria e Graça num TukTuk elétrico até 6 pessoas.',
    },
    nav: {
      home: 'Início',
      about: 'Sobre nós',
      tours: 'Passeios',
      fleet: 'Frota',
      gallery: 'Galeria',
      reviews: 'Avaliações',
      booking: 'Reservas',
      contact: 'Contactos',
      bookNow: 'Reservar',
      menu: 'Abrir menu',
      close: 'Fechar menu',
      lang: 'Idioma',
    },
    home: {
      eyebrow: 'Lisboa · Guia Local Certificado · RNAAT 67/2026',
      h1: 'Descubra a Lisboa autêntica em passeios privados de TukTuk.',
      sub: 'Suba às colinas históricas num TukTuk elétrico, silencioso e protegido da chuva e do vento. Sem pressas e sem grupos — apenas o seu grupo e um guia que conhece cada rua, miradouro e história.',
      ctaPrimary: 'Reservar passeio privado',
      ctaSecondary: 'Ver passeios',
      trustItems: [
        '100% Privado (até 6 pessoas)',
        'TukTuk Elétrico Factory Limo',
        'Guia Certificado (PT · EN · ES · FR)',
        '5.0★ no Google (43 avaliações)',
      ],
      featEyebrow: 'Passeio em destaque',
      featTitle: 'Alfama, Mouraria & Graça',
      featText:
        'O coração antigo de Lisboa em 1h30: três bairros históricos, miradouros panorâmicos e paragens para fotografias, conduzido pessoalmente pelo Pedro.',
      featMeta: ['1h30 de duração', '150 € por TukTuk', 'Até 6 passageiros'],
      featCta: 'Descobrir este passeio',
      whyEyebrow: 'Diferenciais',
      whyTitle: 'Porque escolher a Tuktukpedrolisbon?',
      why: [
        {
          t: 'Passeios privados e personalizados',
          d: 'Só o seu grupo a bordo, ao seu ritmo e com paragens adaptadas aos seus interesses e fotografias.',
        },
        {
          t: 'Guia local certificado',
          d: 'Atividade licenciada com o registo RNAAT 67/2026 e Certificado Profissional de Animação Turística.',
        },
        {
          t: 'Veículo elétrico confortável',
          d: 'TukTuk Factory Limo 100% elétrico, silencioso, espaçoso e equipado com proteções contra chuva e vento.',
        },
        {
          t: 'Experiência autêntica em Lisboa',
          d: 'Histórias reais, recantos fora dos roteiros turísticos convencionais e a proximidade de quem vive a cidade.',
        },
      ],
      guideEyebrow: 'Conheça o seu guia',
      guideTitle: 'Pedro Azevedo Lemos',
      guideText:
        'Olá, sou o Pedro. Guia local certificado, mostro Lisboa como a vivo: com calma, proximidade e atenção a cada detalhe. Falo português, inglês, espanhol e francês — escolha o idioma e eu trato do resto.',
      guideCta: 'Conhecer o Pedro',
      reviewsEyebrow: 'Avaliações reais',
      reviewsTitle: 'A confiança de quem já viajou connosco.',
      reviewsCta: 'Ver todas as avaliações',
      galleryEyebrow: 'Galeria',
      galleryTitle: 'Momentos de Lisboa',
      galleryCta: 'Ver galeria completa',
      ctaTitle: 'Pronto para descobrir a verdadeira Lisboa?',
      ctaText:
        'Envie o seu pedido de reserva ou fale diretamente pelo WhatsApp. O Pedro confirma a disponibilidade pessoalmente.',
      ctaBtn: 'Reservar passeio privado',
    },
    about: {
      eyebrow: 'Sobre nós',
      h1: 'Lisboa não é apenas uma cidade para visitar. É uma cidade para sentir.',
      intro:
        'A Tuktukpedrolisbon nasceu de uma ideia simples: mostrar Lisboa de forma próxima, autêntica e privada, a quem a quer conhecer de verdade.',
      blocks: [
        {
          t: 'Pedro Azevedo Lemos',
          d: 'Guia local certificado e condutor de cada passeio. Recebe pessoalmente cada visitante e adapta a conversa, o ritmo e as paragens a quem viaja consigo.',
        },
        {
          t: 'A ligação a Lisboa',
          d: 'Lisboeta apaixonado pelas sete colinas, o Pedro cresceu entre a história viva dos bairros tradicionais, os miradouros do Tejo e as pequenas tascas de bairro que dão alma à cidade.',
        },
        {
          t: 'Experiência como guia',
          d: 'Com formação certificada em animação turística e domínio fluente de quatro idiomas, alia rigor histórico a uma hospitalidade calorosa e descontraída.',
        },
        {
          t: 'Filosofia dos passeios privados',
          d: 'Sem grupos desconhecidos, sem microfones impessoais e sem roteiros rígidos. Cada passeio é desenhado para o seu grupo, os seus interesses e o seu tempo.',
        },
        {
          t: 'Os bairros históricos',
          d: 'Alfama, Mouraria e Graça são o ponto de partida: ruas estreitas onde os autocarros não entram, miradouros escondidos e memórias contadas de perto.',
        },
      ],
      certTitle: 'Certificação e identificação da atividade',
      certText:
        'Atividade de animação turística devidamente registada e identificada em Portugal. A documentação oficial pode ser apresentada mediante pedido.',
      cert: [
        { k: 'Registo Turismo de Portugal', v: 'RNAAT 67/2026' },
        { k: 'Certificação', v: 'Certificado Profissional de Animação Turística' },
        { k: 'Responsável', v: 'Pedro Azevedo Lemos' },
        { k: 'Localização', v: 'Rua do Comércio, 39 · Lisboa, Portugal' },
      ],
      cta: 'Reservar com o Pedro',
    },
    tours: {
      eyebrow: 'Passeios e experiências',
      h1: 'Passeios privados de TukTuk em Lisboa',
      intro:
        'Escolha o passeio clássico pelos bairros históricos ou desenhe connosco uma experiência à sua medida.',
      viewTour: 'Ver detalhes',
      bookTour: 'Reservar este passeio',
      alfama: {
        tag: 'Mais procurado',
        name: 'Alfama, Mouraria & Graça',
        desc: 'Os três bairros mais antigos e emblemáticos de Lisboa, com miradouros panorâmicos e paragens para fotografias.',
        meta: '1h30 · 150 € por TukTuk · Até 6 pessoas',
      },
      custom: {
        tag: 'À sua medida',
        name: 'Passeios personalizados',
        desc: 'Diga-nos o que quer ver e quanto tempo tem disponível. O Pedro desenha o percurso ideal para o seu grupo.',
        meta: 'Duração flexível · Sob orçamento · Até 6 pessoas',
      },
      special: {
        tag: 'Ocasiões únicas',
        name: 'Experiências especiais',
        desc: 'Pedidos românticos, roteiros gastronómicos, eventos privados, parcerias com hotéis e escalas de cruzeiros.',
        meta: 'Sob consulta · Atendimento dedicado',
      },
    },
    alfama: {
      eyebrow: 'Passeio privado · 1h30',
      h1: 'Alfama, Mouraria & Graça',
      intro:
        'Suba às colinas mais antigas de Lisboa num TukTuk elétrico e descubra a cidade que nasceu entre o castelo e o rio — os becos de Alfama, a alma multicultural da Mouraria e as vistas da Graça.',
      priceLabel: '150 €',
      priceUnit: 'por TukTuk privado (até 6 passageiros)',
      routeTitle: 'O percurso',
      route: [
        {
          t: 'Alfama',
          d: 'O bairro mais antigo de Lisboa, com ruas sinuosas, escadinhas, fachadas de azulejos e o som distante do Fado.',
        },
        {
          t: 'Mouraria',
          d: 'Bairro histórico e multicultural, berço de grandes histórias da cidade e tradições populares lisboetas.',
        },
        {
          t: 'Graça',
          d: 'Uma das colinas mais altas da cidade, com vistas amplas sobre o Castelo de São Jorge, o Tejo e os telhados antigos.',
        },
        {
          t: 'Miradouros & Paragens',
          d: 'Paragens tranquilas nos principais miradouros e monumentos para fotografias e histórias contadas ao pormenor.',
        },
      ],
      routeNote:
        'O itinerário detalhado é ajustado no próprio dia, de acordo com o trânsito, o tempo e os seus interesses.',
      featuresTitle: 'Características incluídas',
      features: [
        'Passeio 100% privado (só o seu grupo)',
        'Visita guiada com guia local certificado',
        'Paragens dedicadas para fotografias',
        'Veículo elétrico silencioso com proteção de chuva e vento',
        'Disponível em Português, Inglês, Espanhol ou Francês',
      ],
      included: 'Incluído',
      includedList: [
        'TukTuk elétrico privado com motorista/guia certificado',
        'Paragens flexíveis em miradouros e pontos históricos',
        'Recolha no ponto de encontro ou hotel central (mediante pedido)',
      ],
      notIncluded: 'Não incluído',
      notIncludedList: [
        'Entradas em monumentos pagos',
        'Refeições, bebidas ou despesas pessoais',
      ],
      availabilityLabel: 'Disponibilidade',
      availabilityValue: 'Todos os dias, das 08h00 às 18h00',
      cta: 'Reservar este passeio',
    },
    custom: {
      eyebrow: 'À sua medida',
      h1: 'Passeios personalizados em Lisboa',
      intro:
        'Quer explorar Belém, Chiado, Bairro Alto, passar mais tempo num miradouro específico ou combinar vários bairros ao seu ritmo? Conte-nos o que procura e o Pedro prepara um roteiro exclusivo.',
      points: [
        'Duração flexível à sua escolha (2h, 3h, meio dia)',
        'Bairros e monumentos definidos pelos seus interesses',
        'Idioma do passeio à escolha: PT, EN, ES ou FR',
        'Ideal para famílias com crianças, fotógrafos ou primeiras visitas',
      ],
      formTitle: 'Descreva a sua experiência ideal',
      cta: 'Solicitar passeio personalizado',
    },
    special: {
      eyebrow: 'Sob consulta',
      h1: 'Experiências especiais',
      intro:
        'Para além dos passeios históricos, o Pedro organiza experiências exclusivas adaptadas a momentos marcantes ou necessidades de parceiros turísticos.',
      items: [
        {
          t: 'Experiências românticas',
          d: 'Passeios ao pôr do sol pensados para pedidos de casamento, aniversários ou uma surpresa especial a dois.',
        },
        {
          t: 'Experiência gastronómica',
          d: 'Combine os miradouros de Lisboa com paragens estratégicas para provas de pastéis de nata, ginjinha ou petiscos tradicionais.',
        },
        {
          t: 'Eventos e celebrações',
          d: 'Despedidas, aniversários em grupo ou roteiros comemorativos planeados ao minuto.',
        },
        {
          t: 'Hotéis, concierges e agências',
          d: 'Parcerias profissionais com atendimento direto, pontualidade garantida e faturas licenciadas.',
        },
        {
          t: 'Passageiros de cruzeiros',
          d: 'Recolha próxima do Terminal de Cruzeiros de Lisboa e otimização do percurso ao seu tempo em terra.',
        },
      ],
      cta: 'Consultar disponibilidade',
    },
    fleet: {
      eyebrow: 'A nossa frota',
      h1: 'TukTuk Factory Limo',
      intro:
        'Um único veículo, cuidado ao pormenor. Totalmente elétrico, silencioso e confortável, preparado para subir as colinas de Lisboa com segurança em qualquer estação.',
      specs: [
        {
          t: 'Motorização 100% elétrica',
          d: 'Condução suave, silenciosa e sem emissões locais nas ruas estreitas dos bairros históricos.',
        },
        {
          t: 'Capacidade até 6 passageiros',
          d: 'Bancos espaçosos e confortáveis para famílias ou pequenos grupos privados.',
        },
        {
          t: 'Proteção contra chuva e vento',
          d: 'Cortinas laterais transparentes e cobertura integral para viajar confortável todo o ano.',
        },
        {
          t: 'Manutenção rigorosa',
          d: 'Revisões periódicas trimestrais, limpeza diária e cumprimento integral das normas de segurança.',
        },
      ],
      exterior: 'Exterior',
      exteriorCaption: 'Design clássico azul-marinho e cromados sobre a calçada portuguesa.',
      interior: 'Interior',
      interiorCaption: 'Estofos confortáveis e visibilidade panorâmica para não perder nenhum detalhe.',
      comfortTitle: 'Lisboa de perto, com todo o conforto.',
      comfortText:
        'O TukTuk entra onde os autocarros turísticos não chegam: travessas históricas, largos escondidos e miradouros panorâmicos, sempre com o Pedro ao volante.',
      cta: 'Reservar viagem neste TukTuk',
    },
    gallery: {
      eyebrow: 'Galeria',
      h1: 'Momentos de Lisboa',
      intro:
        'Explore o nosso TukTuk elétrico, os bairros históricos, os miradouros ao entardecer e o ambiente dos nossos passeios privados.',
      all: 'Todas',
      cats: {
        tuktuk: 'O nosso TukTuk',
        guide: 'O nosso guia',
        lisbon: 'Lisboa histórica',
        viewpoints: 'Miradouros',
        experiences: 'Conforto e detalhes',
      },
      items: [
        {
          id: 'hero-alfama',
          title: 'Telhados de Alfama e Rio Tejo',
          caption: 'Vista dourada sobre o Castelo de São Jorge e as colinas históricas.',
          category: 'viewpoints',
        },
        {
          id: 'tuktuk-azulejos',
          title: 'TukTuk Elétrico em frente a azulejos',
          caption: 'O nosso TukTuk Factory Limo estacionado numa rua típica de calçada portuguesa.',
          category: 'tuktuk',
        },
        {
          id: 'alfama-lane',
          title: 'Ruas típicas de Alfama',
          caption: 'Varandas floridas, azulejos tradicionais e a autenticidade do bairro mais antigo.',
          category: 'lisbon',
        },
        {
          id: 'miradouro-graca',
          title: 'Entardecer no Miradouro da Graça',
          caption: 'Panorama amplo sobre Lisboa e a Ponte 25 de Abril ao pôr do sol.',
          category: 'viewpoints',
        },
        {
          id: 'guide-pedro',
          title: 'Pedro Azevedo Lemos — Guia Certificado',
          caption: 'Receção personalizada antes de partir à descoberta dos bairros históricos.',
          category: 'guide',
        },
        {
          id: 'tuktuk-cabin',
          title: 'Conforto a bordo',
          caption: 'Bancos estofados e proteção transparente enquanto percorremos as linhas de elétrico.',
          category: 'experiences',
        },
      ],
      prev: 'Anterior',
      next: 'Seguinte',
      close: 'Fechar',
    },
    reviews: {
      eyebrow: 'Avaliações',
      h1: 'Avaliações dos nossos visitantes',
      intro:
        'A confiança de quem explora Lisboa connosco reflete-se nas classificações máximas no Google.',
      ratingLabel: 'Classificação Google',
      count: 'avaliações verificadas',
      viewGoogle: 'Ver avaliações no Google',
      testimonialsTitle: 'O que dizem os nossos viajantes',
      items: [
        {
          id: 'rev-1',
          author: 'Claire & Marc Moreau',
          origin: 'Lyon, França',
          date: 'Outubro 2026',
          tour: 'Alfama, Mouraria & Graça',
          rating: 5,
          text: 'Uma manhã inesquecível em Lisboa. O Pedro conhece histórias fascinantes de Alfama e da Mouraria, adaptou o ritmo aos nossos pais e levou-nos a miradouros sem multidões.',
        },
        {
          id: 'rev-2',
          author: 'David & Sarah Jenkins',
          origin: 'Londres, Reino Unido',
          date: 'Setembro 2026',
          tour: 'Passeio personalizado',
          rating: 5,
          text: 'O TukTuk elétrico é silencioso e muito confortável, mesmo nas subidas em calçada. O Pedro tirou-nos fotografias ótimas e recomendou restaurantes locais genuínos.',
        },
        {
          id: 'rev-3',
          author: 'Mariana & Rodrigo Costa',
          origin: 'São Paulo, Brasil',
          date: 'Agosto 2026',
          tour: 'Alfama, Mouraria & Graça',
          rating: 5,
          text: 'Valeu cada minuto. Para além da simpatia e pontualidade na Rua do Comércio, o Pedro explicou a história da cidade com paixão e calma. Recomendamos a 100%.',
        },
        {
          id: 'rev-4',
          author: 'Elena Morales',
          origin: 'Madrid, Espanha',
          date: 'Julho 2026',
          tour: 'Experiência especial',
          rating: 5,
          text: 'Reservámos em espanhol para a nossa família de cinco pessoas e coubemos todos perfeitamente. Um passeio privado impecável que nos fez apaixonar por Lisboa.',
        },
      ],
    },
    booking: {
      eyebrow: 'Reservas',
      h1: 'Pedido de reserva',
      intro:
        'Preencha os detalhes do seu passeio. Ao submeter, geramos o seu pedido formatado para enviar diretamente ao Pedro via WhatsApp e confirmar disponibilidade.',
      notice:
        'Este formulário prepara o seu pedido de reserva — a confirmação final de disponibilidade e pagamento é feita diretamente com o Pedro.',
      condTitle: 'Condições de reserva',
      cond: [
        {
          t: 'Antecedência',
          d: 'Recomendamos reservar com pelo menos 48 horas de antecedência.',
        },
        {
          t: 'Cancelamento gratuito',
          d: 'Devolução integral do valor em cancelamentos até 48 horas antes do passeio.',
        },
        {
          t: 'Condições meteorológicas',
          d: 'O veículo tem proteção lateral contra chuva e vento; apenas cancelamos em condições extremas, com proposta de nova data.',
        },
        {
          t: 'Pagamento',
          d: 'Pagamento total antecipado após confirmação de disponibilidade.',
        },
        {
          t: 'Métodos aceites',
          d: 'Numerário, MB WAY, cartões Multibanco / Visa / Mastercard e link de pagamento Stripe.',
        },
      ],
      childTitle: 'Crianças',
      childText:
        'Existem condições especiais para crianças dos 3 aos 10 anos. Indique a presença de crianças nas observações para confirmação pelo operador.',
      whatsappDirectTitle: 'Prefere falar já por WhatsApp?',
      whatsappDirectText:
        'Se tiver dúvidas rápidas sobre horários ou ponto de encontro, envie mensagem direta ao Pedro.',
    },
    contact: {
      eyebrow: 'Contactos',
      h1: 'Fale diretamente com o Pedro',
      intro:
        'Telefone, WhatsApp, email ou Instagram — escolha o canal que preferir para combinar o seu passeio em Lisboa.',
      phone: 'Telefone',
      whatsapp: 'WhatsApp',
      email: 'Email',
      instagram: 'Instagram',
      meeting: 'Ponto de encontro',
      hours: 'Horário de atendimento',
      hoursValue: 'Todos os dias, 08h00 – 18h00',
      mapBtn: 'Abrir no Google Maps',
      mapConsentTitle: 'Localização do ponto de encontro',
      mapConsent:
        'O mapa interativo é fornecido pelo Google Maps e pode definir cookies de terceiros quando carregado.',
      loadMap: 'Carregar mapa interativo',
      formTitle: 'Envie uma mensagem rápida',
    },
    form: {
      tour: 'Passeio pretendido',
      tourOpt: {
        alfama: 'Alfama, Mouraria & Graça (1h30 · 150 €)',
        custom: 'Passeio personalizado',
        special: 'Experiência especial',
        other: 'Outro / ainda não decidi',
      },
      date: 'Data pretendida',
      time: 'Hora pretendida',
      passengers: 'Número de passageiros (1–6)',
      language: 'Idioma do passeio',
      langOpt: {
        pt: 'Português',
        en: 'Inglês',
        es: 'Espanhol',
        fr: 'Francês',
      },
      name: 'Nome completo',
      email: 'Email',
      phone: 'Telefone / WhatsApp',
      pickup: 'Pretende recolha no hotel?',
      yes: 'Sim',
      no: 'Não (ponto de encontro na Baixa)',
      pickupLocation: 'Nome ou morada do hotel em Lisboa',
      pickupPlaceholder: 'Ex: Hotel Mundial, Praça Martim Moniz',
      duration: 'Duração pretendida',
      places: 'Locais ou bairros que gostaria de conhecer',
      placesPlaceholder: 'Ex: Alfama, Miradouro da Senhora do Monte, Belém...',
      notes: 'Observações adicionais',
      notesPlaceholder: 'Ex: Viajamos com 2 crianças, interesse em fotografia...',
      message: 'Mensagem',
      messagePlaceholder: 'Escreva a sua questão ou detalhes do passeio...',
      select: 'Selecione uma opção',
      consent: 'Aceito que os meus dados sejam utilizados apenas para responder a este pedido, nos termos da',
      privacy: 'Política de Privacidade',
      submitWhatsapp: 'Preparar e enviar por WhatsApp',
      contactSubmitWhatsapp: 'Enviar mensagem por WhatsApp',
      okTitle: 'Pedido pronto para envio!',
      okText:
        'O seu resumo de reserva foi criado. Caso o WhatsApp não tenha aberto automaticamente, utilize o botão abaixo para enviar os detalhes diretamente ao Pedro.',
      okContactTitle: 'Mensagem pronta para envio!',
      okContactText:
        'Os seus dados estão formatados e prontos. Clique no botão abaixo para abrir a conversa no WhatsApp ou enviar por email.',
      openWhatsapp: 'Abrir conversa no WhatsApp',
      sendEmail: 'Enviar por Email',
      copyMessage: 'Copiar texto',
      copied: 'Copiado!',
      again: 'Fazer novo pedido',
      summaryTitle: 'Resumo do pedido',
      err: {
        required: 'Este campo é obrigatório.',
        email: 'Introduza um endereço de email válido.',
        phone: 'Introduza um número de telefone válido (mín. 7 dígitos).',
        date: 'Escolha a data de hoje ou uma data futura.',
        passengers: 'Indique entre 1 e 6 passageiros.',
        consent: 'É necessário aceitar a Política de Privacidade para continuar.',
      },
    },
    legal: {
      notice: {
        eyebrow: 'Informação legal',
        h1: 'Aviso Legal',
        s: [
          {
            h: 'Identificação do operador',
            p: 'Tuktukpedrolisbon — Operado por Pedro Azevedo Lemos, atividade de animação turística registada no Turismo de Portugal sob o número RNAAT 67/2026.',
          },
          {
            h: 'Morada de referência e contacto',
            p: 'Rua do Comércio, 39, 1100-150 Lisboa, Portugal · Telefone: +351 917 218 342 · Email: pedroazevedolemos@gmail.com.',
          },
          {
            h: 'Livro de Reclamações',
            p: 'Nos termos da legislação portuguesa, o acesso ao Livro de Reclamações Eletrónico está disponível através da ligação oficial no rodapé deste site.',
          },
        ],
      },
      privacy: {
        eyebrow: 'Proteção de dados',
        h1: 'Política de Privacidade',
        s: [
          {
            h: 'Responsável pelo tratamento',
            p: 'Pedro Azevedo Lemos (Tuktukpedrolisbon), contactável através do endereço pedroazevedolemos@gmail.com.',
          },
          {
            h: 'Dados recolhidos',
            p: 'Recolhemos apenas os dados fornecidos voluntariamente nos formulários de reserva ou contacto (nome, email, telefone e preferências de passeio) para gerir o seu pedido via WhatsApp ou email.',
          },
          {
            h: 'Finalidade e partilha',
            p: 'Os dados destinam-se exclusivamente ao agendamento e resposta ao visitante. Não vendemos nem partilhamos informações pessoais com terceiros para fins comerciais.',
          },
          {
            h: 'Os seus direitos',
            p: 'Pode solicitar o acesso, retificação ou eliminação dos seus dados a qualquer momento por email, bem como apresentar reclamação junto da CNPD.',
          },
        ],
      },
      terms: {
        eyebrow: 'Condições gerais',
        h1: 'Termos e Condições',
        s: [
          {
            h: 'Pedidos de reserva',
            p: 'Os pedidos preparados através do site não constituem reserva automática. A reserva apenas se torna definitiva após confirmação direta de disponibilidade pelo operador e pagamento antecipado.',
          },
          {
            h: 'Cancelamentos e meteorologia',
            p: 'Cancelamentos efetuados até 48 horas antes da hora marcada beneficiam de reembolso integral. Em condições meteorológicas extremas, o passeio pode ser reagendado ou cancelado sem custos.',
          },
          {
            h: 'Preços e lotação',
            p: 'O preço de referência (150 € no circuito clássico Alfama, Mouraria & Graça) corresponde ao aluguer privado de todo o TukTuk até ao máximo legal de 6 passageiros.',
          },
        ],
      },
    },
    footer: {
      tagline: 'Passeios privados de TukTuk elétrico em Lisboa com guia local certificado.',
      cert: 'Certificado Profissional de Animação Turística · RNAAT 67/2026',
      navTitle: 'Navegação',
      toursTitle: 'Experiências',
      legalTitle: 'Informação legal',
      legalNotice: 'Aviso Legal',
      privacy: 'Política de Privacidade',
      terms: 'Termos e Condições',
      complaints: 'Livro de Reclamações',
      copyright: '© 2026 Tuktukpedrolisbon · Todos os direitos reservados.',
    },
  },

  en: {
    meta: {
      title: 'Tuktukpedrolisbon — Lisbon Premium Private Tours',
      description:
        'Private electric TukTuk tours in Lisbon with a certified local guide (RNAAT 67/2026). Alfama, Mouraria and Graça for up to 6 guests.',
    },
    nav: {
      home: 'Home',
      about: 'About us',
      tours: 'Tours',
      fleet: 'Fleet',
      gallery: 'Gallery',
      reviews: 'Reviews',
      booking: 'Booking',
      contact: 'Contact',
      bookNow: 'Book now',
      menu: 'Open menu',
      close: 'Close menu',
      lang: 'Language',
    },
    home: {
      eyebrow: 'Lisbon · Certified Local Guide · RNAAT 67/2026',
      h1: 'Discover authentic Lisbon on private electric TukTuk tours.',
      sub: 'Climb Lisbon’s oldest hills in a quiet electric TukTuk protected from rain and wind. No crowds, no rush — just your private group and a certified local guide who knows every corner.',
      ctaPrimary: 'Book your private tour',
      ctaSecondary: 'Explore tours',
      trustItems: [
        '100% Private (up to 6 guests)',
        'Electric TukTuk Factory Limo',
        'Certified Guide (PT · EN · ES · FR)',
        '5.0★ on Google (43 reviews)',
      ],
      featEyebrow: 'Featured tour',
      featTitle: 'Alfama, Mouraria & Graça',
      featText:
        'The ancient heart of Lisbon in 1h30: three historic neighborhoods, panoramic viewpoints, and photo stops, personally guided by Pedro.',
      featMeta: ['1h30 duration', '€150 per TukTuk', 'Up to 6 passengers'],
      featCta: 'Discover this tour',
      whyEyebrow: 'Why us',
      whyTitle: 'Why choose Tuktukpedrolisbon?',
      why: [
        {
          t: 'Private & tailored tours',
          d: 'Only your group on board, moving at your own pace with stops shaped around your interests.',
        },
        {
          t: 'Certified local guide',
          d: 'Officially licensed tourism activity (RNAAT 67/2026) with a Professional Tour Guide Certificate.',
        },
        {
          t: 'Comfortable electric vehicle',
          d: 'Zero-emission TukTuk Factory Limo, whisper-quiet and equipped with rain and wind protection.',
        },
        {
          t: 'Authentic Lisbon perspective',
          d: 'Genuine neighborhood stories, hidden viewpoints, and warm hospitality from someone who lives the city.',
        },
      ],
      guideEyebrow: 'Meet your guide',
      guideTitle: 'Pedro Azevedo Lemos',
      guideText:
        'Hello, I am Pedro. As a certified local guide, I share Lisbon the way I live it: unhurried, personal, and attentive to every detail. I speak Portuguese, English, Spanish, and French.',
      guideCta: 'Get to know Pedro',
      reviewsEyebrow: 'Guest reviews',
      reviewsTitle: 'Trusted by travelers who explored Lisbon with us.',
      reviewsCta: 'Read all reviews',
      galleryEyebrow: 'Gallery',
      galleryTitle: 'Moments across Lisbon',
      galleryCta: 'View full gallery',
      ctaTitle: 'Ready to discover the real Lisbon?',
      ctaText:
        'Send your booking request or message directly on WhatsApp. Pedro confirms availability personally.',
      ctaBtn: 'Book your private tour',
    },
    about: {
      eyebrow: 'About us',
      h1: 'Lisbon is not just a city to visit. It is a city to feel.',
      intro:
        'Tuktukpedrolisbon started with a simple idea: sharing Lisbon in a close, authentic, and private way with travelers who want to know the real city.',
      blocks: [
        {
          t: 'Pedro Azevedo Lemos',
          d: 'Certified local guide and driver of every single tour. Pedro welcomes each guest personally and adapts the route, stories, and pace to your party.',
        },
        {
          t: 'A lifelong connection to Lisbon',
          d: 'Deeply rooted in Lisbon’s seven hills, Pedro knows the living history of its oldest quarters, Tagus river viewpoints, and neighborhood traditions.',
        },
        {
          t: 'Professional guiding approach',
          d: 'Combining official tour animation certification with fluency in four languages, Pedro blends historical depth with relaxed conversation.',
        },
        {
          t: 'Private tour philosophy',
          d: 'No mixed groups, no rigid scripts, and no hurried schedules. Every ride is dedicated solely to your family or friends.',
        },
        {
          t: 'The historic quarters',
          d: 'Alfama, Mouraria, and Graça are our signature canvas: narrow lanes where tour buses cannot enter, quiet squares, and unforgettable vistas.',
        },
      ],
      certTitle: 'Certification & official registration',
      certText:
        'Duly licensed tourism animation operator in Portugal. Official documentation can be presented upon request.',
      cert: [
        { k: 'Tourism Registry', v: 'RNAAT 67/2026' },
        { k: 'Certification', v: 'Professional Tourist Animation Certificate' },
        { k: 'Operator', v: 'Pedro Azevedo Lemos' },
        { k: 'Location', v: 'Rua do Comércio, 39 · Lisbon, Portugal' },
      ],
      cta: 'Book with Pedro',
    },
    tours: {
      eyebrow: 'Tours & experiences',
      h1: 'Private TukTuk tours in Lisbon',
      intro:
        'Choose our signature route through Lisbon’s oldest neighborhoods or design a bespoke itinerary with Pedro.',
      viewTour: 'View details',
      bookTour: 'Book this tour',
      alfama: {
        tag: 'Most popular',
        name: 'Alfama, Mouraria & Graça',
        desc: 'Lisbon’s three historic hillside neighborhoods, scenic miradouros, and relaxed photo stops.',
        meta: '1h30 · €150 per TukTuk · Up to 6 guests',
      },
      custom: {
        tag: 'Tailor-made',
        name: 'Custom private tours',
        desc: 'Tell us what you want to see and how much time you have. We craft the route around you.',
        meta: 'Flexible duration · Custom quote · Up to 6 guests',
      },
      special: {
        tag: 'Bespoke occasions',
        name: 'Special experiences',
        desc: 'Romantic sunset rides, gastronomy stops, private celebrations, hotel partnerships, and cruise shore excursions.',
        meta: 'By inquiry · Dedicated service',
      },
    },
    alfama: {
      eyebrow: 'Private tour · 1h30',
      h1: 'Alfama, Mouraria & Graça',
      intro:
        'Ascend Lisbon’s oldest hills in a silent electric TukTuk and uncover the city born between castle and river — Alfama’s alleys, Mouraria’s multicultural soul, and Graça’s sweeping panoramas.',
      priceLabel: '€150',
      priceUnit: 'per private TukTuk (up to 6 passengers)',
      routeTitle: 'The route',
      route: [
        {
          t: 'Alfama',
          d: 'Lisbon’s oldest quarter, filled with winding cobbled lanes, staircases, azulejo facades, and Fado heritage.',
        },
        {
          t: 'Mouraria',
          d: 'A historic, multicultural hillside neighborhood rich in everyday Lisbon life and centuries of stories.',
        },
        {
          t: 'Graça',
          d: 'One of the city’s highest viewpoints overlooking São Jorge Castle, the historic center, and the Tagus River.',
        },
        {
          t: 'Viewpoints & Stops',
          d: 'Unhurried stops at iconic miradouros and landmarks for photography and local storytelling.',
        },
      ],
      routeNote:
        'The exact street-by-street itinerary is adjusted on the day according to traffic, weather, and your interests.',
      featuresTitle: 'Tour highlights',
      features: [
        '100% private tour (only your group)',
        'Guided personally by a certified local host',
        'Dedicated photo stops at scenic viewpoints',
        'Quiet electric vehicle with rain & wind curtains',
        'Available in English, Portuguese, Spanish, or French',
      ],
      included: 'Included',
      includedList: [
        'Private electric TukTuk with certified local driver-guide',
        'Flexible viewpoint and monument photo stops',
        'Meeting point pickup or central hotel pickup upon request',
      ],
      notIncluded: 'Not included',
      notIncludedList: [
        'Monument admission tickets',
        'Food, drinks, or personal expenses',
      ],
      availabilityLabel: 'Availability',
      availabilityValue: 'Daily, from 08:00 to 18:00',
      cta: 'Book this tour',
    },
    custom: {
      eyebrow: 'Tailor-made',
      h1: 'Custom private tours in Lisbon',
      intro:
        'Want to explore Belém, Chiado, and Bairro Alto, spend longer at golden-hour viewpoints, or combine several neighborhoods? Tell us your wishes and Pedro will propose a bespoke route.',
      points: [
        'Choose your preferred duration (2h, 3h, half day)',
        'Focus on the neighborhoods and landmarks that interest you most',
        'Guided in EN, PT, ES, or FR',
        'Ideal for families, photography lovers, or first-time visitors',
      ],
      formTitle: 'Describe your ideal experience',
      cta: 'Request custom tour',
    },
    special: {
      eyebrow: 'On request',
      h1: 'Special experiences',
      intro:
        'Beyond classic sightseeing, Pedro curates private experiences for milestone moments and hospitality partners.',
      items: [
        {
          t: 'Romantic experiences',
          d: 'Golden-hour private rides designed for proposals, anniversaries, or an intimate afternoon in Lisbon.',
        },
        {
          t: 'Gastronomic routes',
          d: 'Pair Lisbon’s scenic hills with authentic stops for pastéis de nata, ginjinha, or local petiscos.',
        },
        {
          t: 'Special events & celebrations',
          d: 'Private group celebrations and custom itineraries coordinated down to the minute.',
        },
        {
          t: 'Hotels, concierges & agencies',
          d: 'Reliable B2B partnerships with punctual pickups and fully licensed invoicing.',
        },
        {
          t: 'Cruise ship passengers',
          d: 'Convenient pickup near the Lisbon Cruise Terminal tailored around your ship’s port schedule.',
        },
      ],
      cta: 'Check availability',
    },
    fleet: {
      eyebrow: 'Our fleet',
      h1: 'TukTuk Factory Limo',
      intro:
        'A single, meticulously maintained electric vehicle — quiet, spacious, and comfortable in every season.',
      specs: [
        {
          t: '100% electric drive',
          d: 'Smooth, whisper-quiet ride with zero local emissions through historic cobblestone streets.',
        },
        {
          t: 'Up to 6 passengers',
          d: 'Generous padded bench seating for families or small private groups.',
        },
        {
          t: 'All-weather protection',
          d: 'Clear roll-down side curtains and full canopy keep you sheltered from rain and wind.',
        },
        {
          t: 'Regular maintenance',
          d: 'Quarterly mechanical inspections and daily cleaning for complete peace of mind.',
        },
      ],
      exterior: 'Exterior',
      exteriorCaption: 'Classic navy finish with chrome detailing on Lisbon cobblestones.',
      interior: 'Interior',
      interiorCaption: 'Stitched seating and wide panoramic sightlines throughout the city.',
      comfortTitle: 'Lisbon up close, in comfort.',
      comfortText:
        'Our TukTuk reaches narrow lanes and hilltop squares where large tour buses cannot go — always with Pedro at the wheel.',
      cta: 'Book a ride in this TukTuk',
    },
    gallery: {
      eyebrow: 'Gallery',
      h1: 'Moments across Lisbon',
      intro:
        'Explore our electric TukTuk, historic Alfama lanes, sunset viewpoints, and the atmosphere of a private tour.',
      all: 'All',
      cats: {
        tuktuk: 'Our TukTuk',
        guide: 'Your guide',
        lisbon: 'Historic Lisbon',
        viewpoints: 'Viewpoints',
        experiences: 'Comfort & details',
      },
      items: [
        {
          id: 'hero-alfama',
          title: 'Alfama rooftops & Tagus River',
          caption: 'Golden hour over São Jorge Castle and Lisbon’s terracotta skyline.',
          category: 'viewpoints',
        },
        {
          id: 'tuktuk-azulejos',
          title: 'Electric TukTuk by azulejo tiles',
          caption: 'Our navy TukTuk Factory Limo parked on traditional Portuguese cobblestones.',
          category: 'tuktuk',
        },
        {
          id: 'alfama-lane',
          title: 'Historic Alfama lane',
          caption: 'Flower-lined iron balconies and ceramic tile facades in Lisbon’s oldest quarter.',
          category: 'lisbon',
        },
        {
          id: 'miradouro-graca',
          title: 'Sunset at Miradouro da Graça',
          caption: 'Sweeping sunset views across the hills and 25 de Abril Bridge.',
          category: 'viewpoints',
        },
        {
          id: 'guide-pedro',
          title: 'Pedro Azevedo Lemos — Certified Guide',
          caption: 'A warm local welcome before setting off through Lisbon’s hills.',
          category: 'guide',
        },
        {
          id: 'tuktuk-cabin',
          title: 'Onboard comfort',
          caption: 'Padded seating and weather curtains while passing Lisbon’s iconic trams.',
          category: 'experiences',
        },
      ],
      prev: 'Previous',
      next: 'Next',
      close: 'Close',
    },
    reviews: {
      eyebrow: 'Reviews',
      h1: 'Guest reviews',
      intro:
        'See why travelers rate their private Lisbon tour with Pedro 5.0 out of 5 stars on Google.',
      ratingLabel: 'Google Rating',
      count: 'verified reviews',
      viewGoogle: 'View reviews on Google',
      testimonialsTitle: 'Traveler stories',
      items: [
        {
          id: 'rev-1',
          author: 'Claire & Marc Moreau',
          origin: 'Lyon, France',
          date: 'October 2026',
          tour: 'Alfama, Mouraria & Graça',
          rating: 5,
          text: 'An unforgettable morning in Lisbon. Pedro knows captivating stories of Alfama and Mouraria, adjusted the pace for our parents, and took us to quiet viewpoints.',
        },
        {
          id: 'rev-2',
          author: 'David & Sarah Jenkins',
          origin: 'London, UK',
          date: 'September 2026',
          tour: 'Custom private tour',
          rating: 5,
          text: 'The electric TukTuk is remarkably quiet and comfortable even on steep cobblestones. Pedro took great photos for us and shared wonderful local dining tips.',
        },
        {
          id: 'rev-3',
          author: 'Mariana & Rodrigo Costa',
          origin: 'São Paulo, Brazil',
          date: 'August 2026',
          tour: 'Alfama, Mouraria & Graça',
          rating: 5,
          text: 'Worth every minute. Punctual meeting at Rua do Comércio, warm hospitality, and deep knowledge of Lisbon’s neighborhoods. 100% recommended.',
        },
        {
          id: 'rev-4',
          author: 'Elena Morales',
          origin: 'Madrid, Spain',
          date: 'July 2026',
          tour: 'Special experience',
          rating: 5,
          text: 'We booked a tour in Spanish for our family of five and everyone rode comfortably. A seamless private experience that made us fall in love with Lisbon.',
        },
      ],
    },
    booking: {
      eyebrow: 'Booking',
      h1: 'Tour booking request',
      intro:
        'Fill in your preferred tour details. When submitted, we generate a structured request ready to send directly to Pedro on WhatsApp to confirm availability.',
      notice:
        'This form prepares a booking request — final availability and payment instructions are confirmed personally by Pedro.',
      condTitle: 'Booking conditions',
      cond: [
        {
          t: 'Advance notice',
          d: 'We recommend booking at least 48 hours in advance.',
        },
        {
          t: 'Free cancellation',
          d: 'Full refund for cancellations made up to 48 hours before departure.',
        },
        {
          t: 'Weather policy',
          d: 'Our TukTuk has rain and wind protection; tours are only canceled in extreme weather with an offer to reschedule.',
        },
        {
          t: 'Payment',
          d: 'Full advance payment once Pedro confirms your date and time.',
        },
        {
          t: 'Accepted methods',
          d: 'Cash, MB WAY, Multibanco / Visa / Mastercard, and Stripe payment link.',
        },
      ],
      childTitle: 'Children',
      childText:
        'Special conditions apply for children aged 3 to 10. Mention children in the notes so Pedro can confirm details.',
      whatsappDirectTitle: 'Prefer to message directly on WhatsApp?',
      whatsappDirectText:
        'Have a quick question about pickup times or availability? Start a WhatsApp chat with Pedro.',
    },
    contact: {
      eyebrow: 'Contact',
      h1: 'Speak directly with Pedro',
      intro:
        'Phone, WhatsApp, email, or Instagram — reach out however you prefer to plan your Lisbon tour.',
      phone: 'Phone',
      whatsapp: 'WhatsApp',
      email: 'Email',
      instagram: 'Instagram',
      meeting: 'Meeting point',
      hours: 'Operating hours',
      hoursValue: 'Every day, 08:00 – 18:00',
      mapBtn: 'Open in Google Maps',
      mapConsentTitle: 'Meeting point location',
      mapConsent:
        'The interactive map is provided by Google Maps and may set third-party cookies once loaded.',
      loadMap: 'Load interactive map',
      formTitle: 'Send a quick message',
    },
    form: {
      tour: 'Preferred tour',
      tourOpt: {
        alfama: 'Alfama, Mouraria & Graça (1h30 · €150)',
        custom: 'Custom private tour',
        special: 'Special experience',
        other: 'Other / undecided',
      },
      date: 'Preferred date',
      time: 'Preferred time',
      passengers: 'Number of passengers (1–6)',
      language: 'Tour language',
      langOpt: {
        pt: 'Portuguese',
        en: 'English',
        es: 'Spanish',
        fr: 'French',
      },
      name: 'Full name',
      email: 'Email',
      phone: 'Phone / WhatsApp',
      pickup: 'Would you like hotel pickup?',
      yes: 'Yes',
      no: 'No (Downtown meeting point)',
      pickupLocation: 'Hotel name or Lisbon address',
      pickupPlaceholder: 'e.g. Hotel Mundial, Martim Moniz',
      duration: 'Preferred duration',
      places: 'Places you would like to visit',
      placesPlaceholder: 'e.g. Alfama, Senhora do Monte, Belém...',
      notes: 'Additional notes',
      notesPlaceholder: 'e.g. Traveling with 2 children, photography stops...',
      message: 'Message',
      messagePlaceholder: 'Write your question or tour details...',
      select: 'Select an option',
      consent: 'I agree that my details will only be used to reply to this request under the',
      privacy: 'Privacy Policy',
      submitWhatsapp: 'Prepare & send via WhatsApp',
      contactSubmitWhatsapp: 'Send message via WhatsApp',
      okTitle: 'Booking request ready!',
      okText:
        'Your formatted booking summary is ready. If WhatsApp did not open automatically, click below to send it straight to Pedro.',
      okContactTitle: 'Message ready to send!',
      okContactText:
        'Your inquiry is formatted and ready. Use the buttons below to open WhatsApp or send via email.',
      openWhatsapp: 'Open WhatsApp chat',
      sendEmail: 'Send via Email',
      copyMessage: 'Copy text',
      copied: 'Copied!',
      again: 'Create another request',
      summaryTitle: 'Request summary',
      err: {
        required: 'This field is required.',
        email: 'Please enter a valid email address.',
        phone: 'Please enter a valid phone number (at least 7 digits).',
        date: 'Please choose today or a future date.',
        passengers: 'Please enter between 1 and 6 passengers.',
        consent: 'Please accept the Privacy Policy to continue.',
      },
    },
    legal: {
      notice: {
        eyebrow: 'Legal information',
        h1: 'Legal Notice',
        s: [
          {
            h: 'Operator identification',
            p: 'Tuktukpedrolisbon — Operated by Pedro Azevedo Lemos, licensed tourism animation operator registered with Turismo de Portugal under RNAAT 67/2026.',
          },
          {
            h: 'Address & contact',
            p: 'Rua do Comércio, 39, 1100-150 Lisboa, Portugal · Phone: +351 917 218 342 · Email: pedroazevedolemos@gmail.com.',
          },
          {
            h: 'Complaints book',
            p: 'In accordance with Portuguese law, the official Electronic Complaints Book (Livro de Reclamações) is accessible via the footer link.',
          },
        ],
      },
      privacy: {
        eyebrow: 'Data protection',
        h1: 'Privacy Policy',
        s: [
          {
            h: 'Data controller',
            p: 'Pedro Azevedo Lemos (Tuktukpedrolisbon), reachable at pedroazevedolemos@gmail.com.',
          },
          {
            h: 'Information collected',
            p: 'We only collect the details you voluntarily provide in the booking or contact forms (name, email, phone, and tour preferences) to respond via WhatsApp or email.',
          },
          {
            h: 'Purpose & sharing',
            p: 'Your data is used strictly to coordinate your tour request and is never sold or shared for third-party marketing.',
          },
          {
            h: 'Your rights',
            p: 'You may request access, correction, or deletion of your data at any time by email, or file a complaint with the Portuguese Data Protection Authority (CNPD).',
          },
        ],
      },
      terms: {
        eyebrow: 'General conditions',
        h1: 'Terms & Conditions',
        s: [
          {
            h: 'Booking requests',
            p: 'Requests prepared through the website do not constitute automatic confirmation. A tour is confirmed only after direct availability approval and advance payment.',
          },
          {
            h: 'Cancellations & weather',
            p: 'Cancellations made at least 48 hours before departure receive a full refund. In severe weather, tours may be rescheduled or refunded in full.',
          },
          {
            h: 'Pricing & capacity',
            p: 'Listed prices (such as €150 for Alfama, Mouraria & Graça) cover the entire private electric TukTuk for up to 6 passengers.',
          },
        ],
      },
    },
    footer: {
      tagline: 'Private electric TukTuk tours in Lisbon with a certified local guide.',
      cert: 'Professional Tourist Animation Certificate · RNAAT 67/2026',
      navTitle: 'Navigation',
      toursTitle: 'Experiences',
      legalTitle: 'Legal',
      legalNotice: 'Legal Notice',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      complaints: 'Complaints Book',
      copyright: '© 2026 Tuktukpedrolisbon · All rights reserved.',
    },
  },

  es: {
    meta: {
      title: 'Tuktukpedrolisbon — Lisbon Premium Private Tours',
      description:
        'Tours privados en TukTuk eléctrico por Lisboa con guía local certificado (RNAAT 67/2026). Alfama, Mouraria y Graça hasta 6 personas.',
    },
    nav: {
      home: 'Inicio',
      about: 'Nosotros',
      tours: 'Tours',
      fleet: 'Flota',
      gallery: 'Galería',
      reviews: 'Opiniones',
      booking: 'Reservas',
      contact: 'Contacto',
      bookNow: 'Reservar',
      menu: 'Abrir menú',
      close: 'Cerrar menú',
      lang: 'Idioma',
    },
    home: {
      eyebrow: 'Lisboa · Guía Local Certificado · RNAAT 67/2026',
      h1: 'Descubre la Lisboa auténtica en tours privados de TukTuk.',
      sub: 'Sube a las colinas históricas en un TukTuk eléctrico, silencioso y protegido de la lluvia y el viento. Sin prisas ni grupos — solo los tuyos y un guía local certificado.',
      ctaPrimary: 'Reservar tour privado',
      ctaSecondary: 'Ver tours',
      trustItems: [
        '100% Privado (hasta 6 personas)',
        'TukTuk Eléctrico Factory Limo',
        'Guía Certificado (PT · EN · ES · FR)',
        '5.0★ en Google (43 opiniones)',
      ],
      featEyebrow: 'Tour destacado',
      featTitle: 'Alfama, Mouraria & Graça',
      featText:
        'El corazón antiguo de Lisboa en 1h30: tres barrios históricos, miradores panorámicos y paradas para fotos, guiado personalmente por Pedro.',
      featMeta: ['1h30 de duración', '150 € por TukTuk', 'Hasta 6 pasajeros'],
      featCta: 'Descubrir este tour',
      whyEyebrow: 'Ventajas',
      whyTitle: '¿Por qué elegir Tuktukpedrolisbon?',
      why: [
        {
          t: 'Tours privados y a medida',
          d: 'Solo tu grupo a bordo, a vuestro ritmo y con paradas adaptadas a vuestros intereses.',
        },
        {
          t: 'Guía local certificado',
          d: 'Actividad turística registrada (RNAAT 67/2026) con Certificado Profesional de Animación Turística.',
        },
        {
          t: 'Vehículo eléctrico confortable',
          d: 'TukTuk Factory Limo 100% eléctrico, silencioso y equipado con protección lateral contra lluvia y viento.',
        },
        {
          t: 'Experiencia auténtica en Lisboa',
          d: 'Historias reales, rincones fuera de las rutas masivas y la cercanía de quien vive la ciudad.',
        },
      ],
      guideEyebrow: 'Conoce a tu guía',
      guideTitle: 'Pedro Azevedo Lemos',
      guideText:
        'Hola, soy Pedro. Como guía local certificado, muestro Lisboa tal como la vivo: con calma, cercanía y atención a cada detalle. Hablo portugués, inglés, español y francés.',
      guideCta: 'Conocer a Pedro',
      reviewsEyebrow: 'Opiniones',
      reviewsTitle: 'La confianza de quienes ya viajaron con nosotros.',
      reviewsCta: 'Ver todas las opiniones',
      galleryEyebrow: 'Galería',
      galleryTitle: 'Momentos en Lisboa',
      galleryCta: 'Ver galería completa',
      ctaTitle: '¿Listo para descubrir la verdadera Lisboa?',
      ctaText:
        'Envía tu solicitud de reserva o escribe directamente por WhatsApp. Pedro confirma la disponibilidad personalmente.',
      ctaBtn: 'Reservar tour privado',
    },
    about: {
      eyebrow: 'Sobre nosotros',
      h1: 'Lisboa no es solo una ciudad para visitar. Es una ciudad para sentir.',
      intro:
        'Tuktukpedrolisbon nació de una idea sencilla: mostrar Lisboa de forma cercana, auténtica y privada a quienes desean conocerla de verdad.',
      blocks: [
        {
          t: 'Pedro Azevedo Lemos',
          d: 'Guía local certificado y conductor de cada recorrido. Recibe personalmente a cada visitante y adapta el ritmo a su grupo.',
        },
        {
          t: 'Vínculo con Lisboa',
          d: 'Apasionado por las siete colinas, Pedro conoce de cerca las tradiciones de los barrios antiguos y los mejores miradores sobre el Tajo.',
        },
        {
          t: 'Experiencia como guía',
          d: 'Certificado oficialmente y fluido en cuatro idiomas, combina rigor histórico con un trato cálido y cercano.',
        },
        {
          t: 'Filosofía privada',
          d: 'Sin grupos compartidos ni guiones rígidos. Cada tour se adapta a vuestro tiempo y curiosidad.',
        },
        {
          t: 'Los barrios históricos',
          d: 'Alfama, Mouraria y Graça son nuestro punto de partida: callejuelas inaccesibles para autobuses y vistas inolvidables.',
        },
      ],
      certTitle: 'Certificación e identificación oficial',
      certText:
        'Actividad turística debidamente registrada en Portugal. Documentación disponible bajo solicitud.',
      cert: [
        { k: 'Registro', v: 'RNAAT 67/2026' },
        { k: 'Certificación', v: 'Certificado Profesional de Animación Turística' },
        { k: 'Responsable', v: 'Pedro Azevedo Lemos' },
        { k: 'Ubicación', v: 'Rua do Comércio, 39 · Lisboa, Portugal' },
      ],
      cta: 'Reservar con Pedro',
    },
    tours: {
      eyebrow: 'Tours y experiencias',
      h1: 'Tours privados de TukTuk en Lisboa',
      intro:
        'Elige el recorrido clásico por los barrios históricos o diseña con nosotros una experiencia a tu medida.',
      viewTour: 'Ver detalles',
      bookTour: 'Reservar este tour',
      alfama: {
        tag: 'Más solicitado',
        name: 'Alfama, Mouraria & Graça',
        desc: 'Los tres barrios más antiguos de Lisboa, miradores panorámicos y paradas para fotografías.',
        meta: '1h30 · 150 € por TukTuk · Hasta 6 personas',
      },
      custom: {
        tag: 'A tu medida',
        name: 'Tours personalizados',
        desc: 'Cuéntanos qué quieres ver y cuánto tiempo tienes. Diseñamos el recorrido ideal.',
        meta: 'Duración flexible · A consultar · Hasta 6 personas',
      },
      special: {
        tag: 'Ocasiones únicas',
        name: 'Experiencias especiales',
        desc: 'Propuestas románticas, gastronomía, eventos privados, hoteles, agencias y escalas de cruceros.',
        meta: 'Bajo consulta · Atención dedicada',
      },
    },
    alfama: {
      eyebrow: 'Tour privado · 1h30',
      h1: 'Alfama, Mouraria & Graça',
      intro:
        'Sube a las colinas más antiguas de Lisboa en TukTuk eléctrico y descubre las callejuelas de Alfama, el alma multicultural de Mouraria y las vistas de Graça.',
      priceLabel: '150 €',
      priceUnit: 'por TukTuk privado (hasta 6 pasajeros)',
      routeTitle: 'El recorrido',
      route: [
        {
          t: 'Alfama',
          d: 'El barrio más antiguo de Lisboa, con calles empedradas, escalinatas, azulejos y tradición de Fado.',
        },
        {
          t: 'Mouraria',
          d: 'Barrio histórico y multicultural, cuna de muchas historias populares lisboetas.',
        },
        {
          t: 'Graça',
          d: 'Una de las colinas más altas de la ciudad, con vistas panorámicas hacia el castillo y el río Tajo.',
        },
        {
          t: 'Miradores y paradas',
          d: 'Paradas tranquilas en miradores emblemáticos para fotos e historias locales.',
        },
      ],
      routeNote:
        'El itinerario detallado se ajusta el mismo día según el tráfico, el clima y vuestros intereses.',
      featuresTitle: 'Características',
      features: [
        'Tour 100% privado (solo tu grupo)',
        'Visita guiada con guía local certificado',
        'Paradas para fotografías en miradores',
        'TukTuk eléctrico silencioso con protección de lluvia y viento',
        'Disponible en Español, Portugués, Inglés o Francés',
      ],
      included: 'Incluido',
      includedList: [
        'TukTuk eléctrico privado con conductor/guía certificado',
        'Paradas flexibles en miradores y puntos históricos',
        'Recogida en el punto de encuentro o hotel céntrico bajo petición',
      ],
      notIncluded: 'No incluido',
      notIncludedList: [
        'Entradas a monumentos',
        'Comidas, bebidas o gastos personales',
      ],
      availabilityLabel: 'Disponibilidad',
      availabilityValue: 'Todos los días, de 08:00 a 18:00',
      cta: 'Reservar este tour',
    },
    custom: {
      eyebrow: 'A tu medida',
      h1: 'Tours personalizados en Lisboa',
      intro:
        '¿Quieres visitar Belém, Chiado, Bairro Alto o pasar más tiempo en tus miradores favoritos? Cuéntanos tus preferencias y Pedro diseñará una ruta para ti.',
      points: [
        'Duración flexible a elegir (2h, 3h, medio día)',
        'Barrios y lugares adaptados a tus gustos',
        'Idioma a elegir: ES, PT, EN o FR',
        'Ideal para familias, amantes de la fotografía o primeras visitas',
      ],
      formTitle: 'Describe tu experiencia',
      cta: 'Solicitar tour personalizado',
    },
    special: {
      eyebrow: 'Bajo consulta',
      h1: 'Experiencias especiales',
      intro:
        'Además de los recorridos clásicos, Pedro organiza experiencias exclusivas para momentos especiales y colaboradores turísticos.',
      items: [
        {
          t: 'Experiencias románticas',
          d: 'Paseos al atardecer pensados para pedidas de mano, aniversarios o un recorrido en pareja.',
        },
        {
          t: 'Experiencias gastronómicas',
          d: 'Combina miradores con paradas para degustar pastéis de nata, ginjinha o tapas portuguesas.',
        },
        {
          t: 'Eventos especiales',
          d: 'Celebraciones privadas y rutas conmemorativas planificadas al detalle.',
        },
        {
          t: 'Hoteles y agencias',
          d: 'Colaboraciones directas con puntualidad garantizada y facturación oficial.',
        },
        {
          t: 'Pasajeros de cruceros',
          d: 'Recogida cerca de la Terminal de Cruceros de Lisboa optimizada al tiempo en tierra.',
        },
      ],
      cta: 'Consultar disponibilidad',
    },
    fleet: {
      eyebrow: 'Nuestra flota',
      h1: 'TukTuk Factory Limo',
      intro:
        'Un único vehículo cuidado al detalle. Totalmente eléctrico, silencioso y cómodo en cualquier época del año.',
      specs: [
        {
          t: 'Motorización eléctrica',
          d: 'Silencioso y sin emisiones locales por las calles históricas de Lisboa.',
        },
        {
          t: 'Hasta 6 pasajeros',
          d: 'Amplio espacio para familias o pequeños grupos de amigos.',
        },
        {
          t: 'Protección contra lluvia y viento',
          d: 'Cierres laterales transparentes y techo completo para viajar cómodos todo el año.',
        },
        {
          t: 'Mantenimiento periódico',
          d: 'Revisiones trimestrales y limpieza diaria.',
        },
      ],
      exterior: 'Exterior',
      exteriorCaption: 'Acabado azul marino sobre el empedrado tradicional portugués.',
      interior: 'Interior',
      interiorCaption: 'Asientos acolchados y gran visibilidad panorámica.',
      comfortTitle: 'Lisboa de cerca, con comodidad.',
      comfortText:
        'El TukTuk llega donde los autobuses no pueden entrar: calles estrechas, plazas escondidas y miradores, siempre con Pedro al volante.',
      cta: 'Reservar en este TukTuk',
    },
    gallery: {
      eyebrow: 'Galería',
      h1: 'Momentos en Lisboa',
      intro:
        'Descubre nuestro TukTuk eléctrico, los barrios históricos, los miradores al atardecer y el ambiente de nuestros tours.',
      all: 'Todas',
      cats: {
        tuktuk: 'Nuestro TukTuk',
        guide: 'Tu guía',
        lisbon: 'Lisboa histórica',
        viewpoints: 'Miradores',
        experiences: 'Confort y detalles',
      },
      items: [
        {
          id: 'hero-alfama',
          title: 'Tejados de Alfama y río Tajo',
          caption: 'Vista dorada sobre el Castillo de San Jorge y las colinas.',
          category: 'viewpoints',
        },
        {
          id: 'tuktuk-azulejos',
          title: 'TukTuk eléctrico frente a azulejos',
          caption: 'Nuestro TukTuk Factory Limo sobre la calzada portuguesa.',
          category: 'tuktuk',
        },
        {
          id: 'alfama-lane',
          title: 'Calles típicas de Alfama',
          caption: 'Balcones con flores y fachadas de azulejos en el barrio más antiguo.',
          category: 'lisbon',
        },
        {
          id: 'miradouro-graca',
          title: 'Atardecer en Miradouro da Graça',
          caption: 'Panorámica sobre Lisboa y el Puente 25 de Abril.',
          category: 'viewpoints',
        },
        {
          id: 'guide-pedro',
          title: 'Pedro Azevedo Lemos — Guía Certificado',
          caption: 'Bienvenida cercana antes de recorrer las colinas históricas.',
          category: 'guide',
        },
        {
          id: 'tuktuk-cabin',
          title: 'Comodidad a bordo',
          caption: 'Asientos acolchados y protección lateral junto al tranvía histórico.',
          category: 'experiences',
        },
      ],
      prev: 'Anterior',
      next: 'Siguiente',
      close: 'Cerrar',
    },
    reviews: {
      eyebrow: 'Opiniones',
      h1: 'Opiniones de nuestros viajeros',
      intro:
        'La satisfacción de quienes descubren Lisboa con Pedro se refleja en nuestras reseñas de 5.0 estrellas en Google.',
      ratingLabel: 'Valoración Google',
      count: 'opiniones verificadas',
      viewGoogle: 'Ver reseñas en Google',
      testimonialsTitle: 'Testimonios',
      items: [
        {
          id: 'rev-1',
          author: 'Claire & Marc Moreau',
          origin: 'Lyon, Francia',
          date: 'Octubre 2026',
          tour: 'Alfama, Mouraria & Graça',
          rating: 5,
          text: 'Una mañana inolvidable en Lisboa. Pedro conoce historias fascinantes de Alfama y Mouraria, adaptó el ritmo a nuestros padres y evitó las aglomeraciones.',
        },
        {
          id: 'rev-2',
          author: 'David & Sarah Jenkins',
          origin: 'Londres, Reino Unido',
          date: 'Septiembre 2026',
          tour: 'Tour personalizado',
          rating: 5,
          text: 'El TukTuk eléctrico es muy silencioso y cómodo incluso en las cuestas empedradas. Pedro nos hizo fotos geniales y nos recomendó sitios locales excelentes.',
        },
        {
          id: 'rev-3',
          author: 'Mariana & Rodrigo Costa',
          origin: 'São Paulo, Brasil',
          date: 'Agosto 2026',
          tour: 'Alfama, Mouraria & Graça',
          rating: 5,
          text: 'Valió cada minuto. Puntualidad en la Rua do Comércio, trato cercano y un gran conocimiento de la historia lisboeta. Muy recomendable.',
        },
        {
          id: 'rev-4',
          author: 'Elena Morales',
          origin: 'Madrid, España',
          date: 'Julio 2026',
          tour: 'Experiencia especial',
          rating: 5,
          text: 'Reservamos el tour en español para cinco personas y viajamos comodísimos. Una experiencia privada impecable para enamorarse de Lisboa.',
        },
      ],
    },
    booking: {
      eyebrow: 'Reservas',
      h1: 'Solicitud de reserva',
      intro:
        'Completa los detalles de tu tour. Al enviar, preparamos tu solicitud lista para mandar directamente a Pedro por WhatsApp y confirmar disponibilidad.',
      notice:
        'Este formulario prepara una solicitud de reserva; la confirmación definitiva y las instrucciones de pago las realiza Pedro personalmente.',
      condTitle: 'Condiciones de reserva',
      cond: [
        {
          t: 'Antelación',
          d: 'Recomendamos reservar con al menos 48 horas de antelación.',
        },
        {
          t: 'Cancelación gratuita',
          d: 'Reembolso completo hasta 48 horas antes de la hora prevista.',
        },
        {
          t: 'Mal tiempo',
          d: 'El TukTuk cuenta con protección lateral; solo se cancela en condiciones extremas con propuesta de cambio de fecha.',
        },
        {
          t: 'Pago',
          d: 'Pago total anticipado una vez confirmada la disponibilidad.',
        },
        {
          t: 'Métodos aceptados',
          d: 'Efectivo, MB WAY, tarjetas Multibanco / Visa / Mastercard y enlace Stripe.',
        },
      ],
      childTitle: 'Niños',
      childText:
        'Existen condiciones especiales para niños de 3 a 10 años. Indícalo en las observaciones para confirmarlo.',
      whatsappDirectTitle: '¿Prefieres escribir directamente por WhatsApp?',
      whatsappDirectText:
        'Si tienes una duda rápida sobre horarios o recogida, contacta ahora con Pedro.',
    },
    contact: {
      eyebrow: 'Contacto',
      h1: 'Habla directamente con Pedro',
      intro:
        'Teléfono, WhatsApp, email o Instagram — elige el canal que prefieras.',
      phone: 'Teléfono',
      whatsapp: 'WhatsApp',
      email: 'Email',
      instagram: 'Instagram',
      meeting: 'Punto de encuentro',
      hours: 'Horario',
      hoursValue: 'Todos los días, 08:00 – 18:00',
      mapBtn: 'Abrir en Google Maps',
      mapConsentTitle: 'Ubicación del punto de encuentro',
      mapConsent:
        'El mapa interactivo es proporcionado por Google Maps y puede utilizar cookies de terceros al cargarse.',
      loadMap: 'Cargar mapa interactivo',
      formTitle: 'Envía un mensaje rápido',
    },
    form: {
      tour: 'Tour deseado',
      tourOpt: {
        alfama: 'Alfama, Mouraria & Graça (1h30 · 150 €)',
        custom: 'Tour personalizado',
        special: 'Experiencia especial',
        other: 'Otro / aún no lo sé',
      },
      date: 'Fecha deseada',
      time: 'Hora deseada',
      passengers: 'Número de pasajeros (1–6)',
      language: 'Idioma del tour',
      langOpt: {
        pt: 'Portugués',
        en: 'Inglés',
        es: 'Español',
        fr: 'Francés',
      },
      name: 'Nombre completo',
      email: 'Email',
      phone: 'Teléfono / WhatsApp',
      pickup: '¿Deseas recogida en tu hotel?',
      yes: 'Sí',
      no: 'No (punto de encuentro en Baixa)',
      pickupLocation: 'Nombre o dirección del hotel en Lisboa',
      pickupPlaceholder: 'Ej: Hotel Mundial, Martim Moniz',
      duration: 'Duración deseada',
      places: 'Lugares que te gustaría visitar',
      placesPlaceholder: 'Ej: Alfama, Miradouro da Senhora do Monte, Belém...',
      notes: 'Observaciones adicionales',
      notesPlaceholder: 'Ej: Viajamos con 2 niños, paradas para fotos...',
      message: 'Mensaje',
      messagePlaceholder: 'Escribe tu consulta o detalles...',
      select: 'Selecciona una opción',
      consent: 'Acepto que mis datos se utilicen únicamente para responder a esta solicitud según la',
      privacy: 'Política de Privacidad',
      submitWhatsapp: 'Preparar y enviar por WhatsApp',
      contactSubmitWhatsapp: 'Enviar mensaje por WhatsApp',
      okTitle: '¡Solicitud lista para enviar!',
      okText:
        'Hemos preparado el resumen de tu reserva. Si WhatsApp no se abrió automáticamente, utiliza el botón inferior para enviarlo directamente a Pedro.',
      okContactTitle: '¡Mensaje listo para enviar!',
      okContactText:
        'Tu consulta está formateada y lista. Usa los botones de abajo para abrir WhatsApp o enviar por email.',
      openWhatsapp: 'Abrir chat en WhatsApp',
      sendEmail: 'Enviar por Email',
      copyMessage: 'Copiar texto',
      copied: '¡Copiado!',
      again: 'Enviar otra solicitud',
      summaryTitle: 'Resumen de la solicitud',
      err: {
        required: 'Campo obligatorio.',
        email: 'Introduce un email válido.',
        phone: 'Introduce un teléfono válido (mín. 7 dígitos).',
        date: 'Elige hoy o una fecha futura.',
        passengers: 'Indica entre 1 y 6 pasajeros.',
        consent: 'Es necesario aceptar la Política de Privacidad.',
      },
    },
    legal: {
      notice: {
        eyebrow: 'Información legal',
        h1: 'Aviso Legal',
        s: [
          {
            h: 'Identificación',
            p: 'Tuktukpedrolisbon — Pedro Azevedo Lemos, operador turístico registrado en Turismo de Portugal bajo el número RNAAT 67/2026.',
          },
          {
            h: 'Dirección y contacto',
            p: 'Rua do Comércio, 39, 1100-150 Lisboa, Portugal · Teléfono: +351 917 218 342 · Email: pedroazevedolemos@gmail.com.',
          },
          {
            h: 'Libro de Reclamaciones',
            p: 'Conforme a la legislación portuguesa, el enlace oficial al Livro de Reclamações Eletrónico está disponible en el pie de página.',
          },
        ],
      },
      privacy: {
        eyebrow: 'Protección de datos',
        h1: 'Política de Privacidad',
        s: [
          {
            h: 'Responsable',
            p: 'Pedro Azevedo Lemos (Tuktukpedrolisbon), pedroazevedolemos@gmail.com.',
          },
          {
            h: 'Datos recogidos',
            p: 'Solo recopilamos los datos facilitados voluntariamente (nombre, email, teléfono y detalles del tour) para gestionar tu solicitud.',
          },
          {
            h: 'Finalidad',
            p: 'Los datos no se venden ni comparten con terceros con fines publicitarios.',
          },
          {
            h: 'Tus derechos',
            p: 'Puedes solicitar acceso, rectificación o eliminación de tus datos por email o ante la CNPD.',
          },
        ],
      },
      terms: {
        eyebrow: 'Condiciones generales',
        h1: 'Términos y Condiciones',
        s: [
          {
            h: 'Solicitudes de reserva',
            p: 'Las solicitudes enviadas desde la web no implican reserva automática; requieren confirmación de disponibilidad y pago anticipado.',
          },
          {
            h: 'Cancelaciones y clima',
            p: 'Devolución íntegra hasta 48 horas antes del inicio. Ante clima extremo, el tour puede reprogramarse o cancelarse sin coste.',
          },
          {
            h: 'Tarifas',
            p: 'Los precios indicados corresponden al vehículo privado completo para un máximo de 6 pasajeros.',
          },
        ],
      },
    },
    footer: {
      tagline: 'Tours privados en TukTuk eléctrico en Lisboa con guía local certificado.',
      cert: 'Certificado Profesional de Animación Turística · RNAAT 67/2026',
      navTitle: 'Navegación',
      toursTitle: 'Experiencias',
      legalTitle: 'Información legal',
      legalNotice: 'Aviso Legal',
      privacy: 'Política de Privacidad',
      terms: 'Términos y Condiciones',
      complaints: 'Libro de Reclamaciones',
      copyright: '© 2026 Tuktukpedrolisbon · Todos los derechos reservados.',
    },
  },

  fr: {
    meta: {
      title: 'Tuktukpedrolisbon — Lisbon Premium Private Tours',
      description:
        'Visites privées en TukTuk électrique à Lisbonne avec guide local certifié (RNAAT 67/2026). Alfama, Mouraria et Graça jusqu’à 6 personnes.',
    },
    nav: {
      home: 'Accueil',
      about: 'À propos',
      tours: 'Circuits',
      fleet: 'Véhicule',
      gallery: 'Galerie',
      reviews: 'Avis',
      booking: 'Réservation',
      contact: 'Contact',
      bookNow: 'Réserver',
      menu: 'Ouvrir le menu',
      close: 'Fermer le menu',
      lang: 'Langue',
    },
    home: {
      eyebrow: 'Lisbonne · Guide Local Certifié · RNAAT 67/2026',
      h1: 'Découvrez le Lisbonne authentique lors de visites privées en TukTuk.',
      sub: 'Gravissez les collines historiques à bord d’un TukTuk électrique silencieux, protégé de la pluie et du vent. Sans foule ni précipitation — uniquement votre groupe et un guide local certifié.',
      ctaPrimary: 'Réserver une visite privée',
      ctaSecondary: 'Découvrir les circuits',
      trustItems: [
        '100 % Privé (jusqu’à 6 personnes)',
        'TukTuk Électrique Factory Limo',
        'Guide Certifié (PT · EN · ES · FR)',
        '5,0★ sur Google (43 avis)',
      ],
      featEyebrow: 'Circuit phare',
      featTitle: 'Alfama, Mouraria & Graça',
      featText:
        'Le cœur historique de Lisbonne en 1h30 : trois quartiers emblématiques, belvédères panoramiques et pauses photos, guidés personnellement par Pedro.',
      featMeta: ['Durée 1h30', '150 € par TukTuk', 'Jusqu’à 6 passagers'],
      featCta: 'Découvrir ce circuit',
      whyEyebrow: 'Atouts',
      whyTitle: 'Pourquoi choisir Tuktukpedrolisbon ?',
      why: [
        {
          t: 'Visites privées et sur mesure',
          d: 'Seul votre groupe à bord, à votre rythme, avec des arrêts adaptés à vos envies.',
        },
        {
          t: 'Guide local certifié',
          d: 'Activité officielle enregistrée sous le numéro RNAAT 67/2026 avec certificat professionnel.',
        },
        {
          t: 'Véhicule électrique confortable',
          d: 'TukTuk Factory Limo 100 % électrique, silencieux et équipé de protections contre la pluie et le vent.',
        },
        {
          t: 'Une immersion authentique',
          d: 'Des histoires locales vécues, des ruelles préservées et l’accueil chaleureux d’un passionné de Lisbonne.',
        },
      ],
      guideEyebrow: 'Votre guide',
      guideTitle: 'Pedro Azevedo Lemos',
      guideText:
        'Bonjour, je suis Pedro. Guide local certifié, je vous montre Lisbonne telle que je la vis : avec calme, proximité et attention. Je parle portugais, anglais, espagnol et français.',
      guideCta: 'Rencontrer Pedro',
      reviewsEyebrow: 'Avis clients',
      reviewsTitle: 'La confiance de ceux qui ont voyagé avec nous.',
      reviewsCta: 'Voir tous les avis',
      galleryEyebrow: 'Galerie',
      galleryTitle: 'Instants de Lisbonne',
      galleryCta: 'Voir toute la galerie',
      ctaTitle: 'Prêt à découvrir le vrai Lisbonne ?',
      ctaText:
        'Envoyez votre demande de réservation ou écrivez directement sur WhatsApp. Pedro confirme personnellement les disponibilités.',
      ctaBtn: 'Réserver une visite privée',
    },
    about: {
      eyebrow: 'À propos',
      h1: 'Lisbonne n’est pas seulement une ville à visiter. C’est une ville à ressentir.',
      intro:
        'Tuktukpedrolisbon est né d’une idée simple : faire découvrir Lisbonne de manière proche, authentique et privée.',
      blocks: [
        {
          t: 'Pedro Azevedo Lemos',
          d: 'Guide local certifié et chauffeur de chaque visite. Il accueille personnellement chaque visiteur et adapte le parcours à votre groupe.',
        },
        {
          t: 'Un lien profond avec Lisbonne',
          d: 'Attaché aux sept collines de la ville, Pedro connaît l’âme des vieux quartiers, les belvédères sur le Tage et les traditions lisboètes.',
        },
        {
          t: 'Expérience de guide',
          d: 'Titulaire du certificat professionnel d’animation touristique et parlant quatre langues, il allie rigueur historique et convivialité.',
        },
        {
          t: 'Philosophie des visites privées',
          d: 'Aucun groupe mixte ni itinéraire figé. Chaque sortie est entièrement dédiée à votre famille ou vos amis.',
        },
        {
          t: 'Les quartiers historiques',
          d: 'Alfama, Mouraria et Graça forment notre terrain d’exploration : ruelles escarpées inaccessibles aux bus et panoramas inoubliables.',
        },
      ],
      certTitle: 'Certification et enregistrement officiel',
      certText:
        'Activité touristique officiellement enregistrée au Portugal. Les documents peuvent être présentés sur demande.',
      cert: [
        { k: 'Enregistrement', v: 'RNAAT 67/2026' },
        { k: 'Certification', v: 'Certificat Professionnel d’Animation Touristique' },
        { k: 'Responsable', v: 'Pedro Azevedo Lemos' },
        { k: 'Localisation', v: 'Rua do Comércio, 39 · Lisbonne, Portugal' },
      ],
      cta: 'Réserver avec Pedro',
    },
    tours: {
      eyebrow: 'Circuits & expériences',
      h1: 'Visites privées en TukTuk à Lisbonne',
      intro:
        'Choisissez le circuit classique dans les quartiers historiques ou composez avec nous une visite sur mesure.',
      viewTour: 'Voir les détails',
      bookTour: 'Réserver ce circuit',
      alfama: {
        tag: 'Le plus demandé',
        name: 'Alfama, Mouraria & Graça',
        desc: 'Les trois quartiers historiques emblématiques de Lisbonne, belvédères et arrêts photos.',
        meta: '1h30 · 150 € par TukTuk · Jusqu’à 6 pers.',
      },
      custom: {
        tag: 'Sur mesure',
        name: 'Circuits sur mesure',
        desc: 'Dites-nous ce que vous souhaitez voir et votre temps disponible. Pedro prépare votre itinéraire.',
        meta: 'Durée flexible · Sur devis · Jusqu’à 6 pers.',
      },
      special: {
        tag: 'Moments d’exception',
        name: 'Expériences spéciales',
        desc: 'Balades romantiques, haltes gastronomiques, événements, hôtels, agences et escales de croisières.',
        meta: 'Sur demande · Service dédié',
      },
    },
    alfama: {
      eyebrow: 'Visite privée · 1h30',
      h1: 'Alfama, Mouraria & Graça',
      intro:
        'Grimpez les plus anciennes collines de Lisbonne en TukTuk électrique et explorez les ruelles d’Alfama, l’âme multiculturelle de Mouraria et les vues de Graça.',
      priceLabel: '150 €',
      priceUnit: 'par TukTuk privé (jusqu’à 6 passagers)',
      routeTitle: 'L’itinéraire',
      route: [
        {
          t: 'Alfama',
          d: 'Le plus vieux quartier de Lisbonne, avec ses ruelles pavées, escaliers, azulejos et traditions du Fado.',
        },
        {
          t: 'Mouraria',
          d: 'Quartier historique et multiculturel, berceau de nombreuses histoires populaires lisboètes.',
        },
        {
          t: 'Graça',
          d: 'L’une des plus hautes collines offrant une vue imprenable sur le château et le Tage.',
        },
        {
          t: 'Belvédères & pauses',
          d: 'Arrêts tranquilles aux principaux miradouros pour photographier la ville et écouter son histoire.',
        },
      ],
      routeNote:
        'L’itinéraire précis est ajusté le jour même selon la circulation, la météo et vos envies.',
      featuresTitle: 'Points forts',
      features: [
        'Visite 100 % privée (votre groupe uniquement)',
        'Accompagnement par un guide local certifié',
        'Arrêts photos aux belvédères',
        'TukTuk électrique silencieux protégé de la pluie et du vent',
        'Disponible en Français, Portugais, Anglais ou Espagnol',
      ],
      included: 'Inclus',
      includedList: [
        'TukTuk électrique privé avec chauffeur-guide certifié',
        'Arrêts flexibles aux belvédères et monuments',
        'Prise en charge au point de rendez-vous ou à l’hôtel central sur demande',
      ],
      notIncluded: 'Non inclus',
      notIncludedList: [
        'Billets d’entrée aux monuments',
        'Repas, boissons et dépenses personnelles',
      ],
      availabilityLabel: 'Disponibilité',
      availabilityValue: 'Tous les jours, de 08h00 à 18h00',
      cta: 'Réserver ce circuit',
    },
    custom: {
      eyebrow: 'Sur mesure',
      h1: 'Visites personnalisées à Lisbonne',
      intro:
        'Envie d’explorer Belém, le Chiado, le Bairro Alto ou de passer plus de temps sur les belvédères ? Partagez vos envies et Pedro concevra un parcours adapté.',
      points: [
        'Durée modulable selon vos besoins (2h, 3h, demi-journée)',
        'Quartiers et étapes choisis selon vos centres d’intérêt',
        'Visite guidée en FR, PT, EN ou ES',
        'Idéal pour les familles, photographes ou premières découvertes',
      ],
      formTitle: 'Décrivez votre visite idéale',
      cta: 'Demander une visite sur mesure',
    },
    special: {
      eyebrow: 'Sur demande',
      h1: 'Expériences spéciales',
      intro:
        'Au-delà des circuits classiques, Pedro organise des expériences uniques pour vos événements et partenaires touristiques.',
      items: [
        {
          t: 'Expériences romantiques',
          d: 'Balades au coucher du soleil pour demandes en mariage, anniversaires ou moments à deux.',
        },
        {
          t: 'Parcours gastronomiques',
          d: 'Associez les collines de Lisbonne à des dégustations de pastéis de nata, ginjinha ou spécialités locales.',
        },
        {
          t: 'Événements privés',
          d: 'Célébrations sur mesure organisées dans les moindres détails.',
        },
        {
          t: 'Hôtels, conciergeries et agences',
          d: 'Partenariats directs avec ponctualité garantie et facturation officielle.',
        },
        {
          t: 'Passagers de croisières',
          d: 'Prise en charge près du terminal de croisière adaptée à votre temps d’escale.',
        },
      ],
      cta: 'Vérifier les disponibilités',
    },
    fleet: {
      eyebrow: 'Notre véhicule',
      h1: 'TukTuk Factory Limo',
      intro:
        'Un seul véhicule entretenu avec le plus grand soin. 100 % électrique, silencieux et confortable en toute saison.',
      specs: [
        {
          t: 'Motorisation électrique',
          d: 'Conduite douce, silencieuse et zéro émission locale dans les ruelles historiques.',
        },
        {
          t: 'Jusqu’à 6 passagers',
          d: 'Banquettes spacieuses pour les familles et petits groupes privés.',
        },
        {
          t: 'Protection pluie et vent',
          d: 'Bâches latérales transparentes et toit intégral pour voyager à l’abri toute l’année.',
        },
        {
          t: 'Entretien rigoureux',
          d: 'Révisions trimestrielles et nettoyage quotidien.',
        },
      ],
      exterior: 'Extérieur',
      exteriorCaption: 'Carrosserie bleu nuit sur les pavés traditionnels de Lisbonne.',
      interior: 'Intérieur',
      interiorCaption: 'Sellerie confortable et large vue panoramique sur la ville.',
      comfortTitle: 'Lisbonne de près, tout en confort.',
      comfortText:
        'Le TukTuk accède aux ruelles et petites places inaccessibles aux autocars, toujours avec Pedro au volant.',
      cta: 'Réserver à bord de ce TukTuk',
    },
    gallery: {
      eyebrow: 'Galerie',
      h1: 'Instants de Lisbonne',
      intro:
        'Découvrez notre TukTuk électrique, les ruelles d’Alfama, les belvédères au coucher du soleil et l’ambiance de nos circuits.',
      all: 'Toutes',
      cats: {
        tuktuk: 'Notre TukTuk',
        guide: 'Votre guide',
        lisbon: 'Lisbonne historique',
        viewpoints: 'Belvédères',
        experiences: 'Confort & détails',
      },
      items: [
        {
          id: 'hero-alfama',
          title: 'Toits d’Alfama et fleuve Tage',
          caption: 'Lumière dorée sur le château Saint-Georges et les collines.',
          category: 'viewpoints',
        },
        {
          id: 'tuktuk-azulejos',
          title: 'TukTuk électrique devant les azulejos',
          caption: 'Notre TukTuk Factory Limo garé sur les pavés portugais.',
          category: 'tuktuk',
        },
        {
          id: 'alfama-lane',
          title: 'Ruelle typique d’Alfama',
          caption: 'Balcons fleuris et façades en faïence dans le plus vieux quartier.',
          category: 'lisbon',
        },
        {
          id: 'miradouro-graca',
          title: 'Coucher de soleil à Graça',
          caption: 'Vue panoramique sur Lisbonne et le pont du 25 Avril.',
          category: 'viewpoints',
        },
        {
          id: 'guide-pedro',
          title: 'Pedro Azevedo Lemos — Guide Certifié',
          caption: 'Accueil personnalisé avant le départ dans les quartiers historiques.',
          category: 'guide',
        },
        {
          id: 'tuktuk-cabin',
          title: 'Confort à bord',
          caption: 'Banquettes matelassées et vue sur les célèbres tramways jaunes.',
          category: 'experiences',
        },
      ],
      prev: 'Précédent',
      next: 'Suivant',
      close: 'Fermer',
    },
    reviews: {
      eyebrow: 'Avis',
      h1: 'Avis de nos visiteurs',
      intro:
        'La satisfaction des voyageurs se reflète dans notre note parfaite de 5,0 étoiles sur Google.',
      ratingLabel: 'Note Google',
      count: 'avis vérifiés',
      viewGoogle: 'Voir les avis sur Google',
      testimonialsTitle: 'Témoignages',
      items: [
        {
          id: 'rev-1',
          author: 'Claire & Marc Moreau',
          origin: 'Lyon, France',
          date: 'Octobre 2026',
          tour: 'Alfama, Mouraria & Graça',
          rating: 5,
          text: 'Une matinée inoubliable à Lisbonne. Pedro connaît des anecdotes passionnantes sur Alfama et Mouraria, a adapté le rythme pour nos parents et évité la foule.',
        },
        {
          id: 'rev-2',
          author: 'David & Sarah Jenkins',
          origin: 'Londres, Royaume-Uni',
          date: 'Septembre 2026',
          tour: 'Circuit sur mesure',
          rating: 5,
          text: 'Le TukTuk électrique est silencieux et très confortable, même sur les pavés escarpés. Pedro a pris de superbes photos et partagé d’excellentes adresses locales.',
        },
        {
          id: 'rev-3',
          author: 'Mariana & Rodrigo Costa',
          origin: 'São Paulo, Brésil',
          date: 'Août 2026',
          tour: 'Alfama, Mouraria & Graça',
          rating: 5,
          text: 'Chaque minute en valait la peine. Ponctualité parfaite à Rua do Comércio, accueil chaleureux et passion pour l’histoire de Lisbonne.',
        },
        {
          id: 'rev-4',
          author: 'Elena Morales',
          origin: 'Madrid, Espagne',
          date: 'Juillet 2026',
          tour: 'Expérience spéciale',
          rating: 5,
          text: 'Nous étions cinq en famille et très bien installés. Une visite privée fluide et mémorable qui nous a fait tomber amoureux de Lisbonne.',
        },
      ],
    },
    booking: {
      eyebrow: 'Réservation',
      h1: 'Demande de réservation',
      intro:
        'Complétez les informations de votre visite. À l’envoi, nous générons votre demande prête à être transmise directement à Pedro via WhatsApp.',
      notice:
        'Ce formulaire prépare une demande de réservation — la confirmation finale des disponibilités et du paiement s’effectue directement avec Pedro.',
      condTitle: 'Conditions de réservation',
      cond: [
        {
          t: 'Délai recommandé',
          d: 'Nous conseillons de réserver au moins 48 heures à l’avance.',
        },
        {
          t: 'Annulation gratuite',
          d: 'Remboursement intégral jusqu’à 48 heures avant l’heure du départ.',
        },
        {
          t: 'Météo',
          d: 'Le véhicule dispose de protections pluie et vent ; annulation uniquement en cas de météo extrême avec report proposé.',
        },
        {
          t: 'Paiement',
          d: 'Paiement total anticipé après confirmation de disponibilité.',
        },
        {
          t: 'Moyens acceptés',
          d: 'Espèces, MB WAY, cartes Multibanco / Visa / Mastercard et lien de paiement Stripe.',
        },
      ],
      childTitle: 'Enfants',
      childText:
        'Des conditions spéciales s’appliquent aux enfants de 3 à 10 ans. Précisez leur présence dans les remarques.',
      whatsappDirectTitle: 'Vous préférez écrire directement sur WhatsApp ?',
      whatsappDirectText:
        'Pour toute question rapide sur un créneau ou le point de rendez-vous, contactez Pedro directement.',
    },
    contact: {
      eyebrow: 'Contact',
      h1: 'Parlez directement avec Pedro',
      intro:
        'Téléphone, WhatsApp, email ou Instagram — choisissez le canal qui vous convient.',
      phone: 'Téléphone',
      whatsapp: 'WhatsApp',
      email: 'Email',
      instagram: 'Instagram',
      meeting: 'Point de rendez-vous',
      hours: 'Horaires',
      hoursValue: 'Tous les jours, 08h00 – 18h00',
      mapBtn: 'Ouvrir dans Google Maps',
      mapConsentTitle: 'Emplacement du rendez-vous',
      mapConsent:
        'La carte interactive est fournie par Google Maps et peut déposer des cookies tiers lors du chargement.',
      loadMap: 'Charger la carte interactive',
      formTitle: 'Envoyer un message rapide',
    },
    form: {
      tour: 'Circuit souhaité',
      tourOpt: {
        alfama: 'Alfama, Mouraria & Graça (1h30 · 150 €)',
        custom: 'Circuit sur mesure',
        special: 'Expérience spéciale',
        other: 'Autre / indécis',
      },
      date: 'Date souhaitée',
      time: 'Heure souhaitée',
      passengers: 'Nombre de passagers (1–6)',
      language: 'Langue de la visite',
      langOpt: {
        pt: 'Portugais',
        en: 'Anglais',
        es: 'Espagnol',
        fr: 'Français',
      },
      name: 'Nom complet',
      email: 'Email',
      phone: 'Téléphone / WhatsApp',
      pickup: 'Souhaitez-vous une prise en charge à l’hôtel ?',
      yes: 'Oui',
      no: 'Non (rendez-vous au centre-ville)',
      pickupLocation: 'Nom ou adresse de l’hôtel à Lisbonne',
      pickupPlaceholder: 'Ex : Hotel Mundial, Martim Moniz',
      duration: 'Durée souhaitée',
      places: 'Lieux que vous aimeriez découvrir',
      placesPlaceholder: 'Ex : Alfama, Senhora do Monte, Belém...',
      notes: 'Remarques complémentaires',
      notesPlaceholder: 'Ex : Voyage avec 2 enfants, pauses photos...',
      message: 'Message',
      messagePlaceholder: 'Écrivez votre question ou vos précisions...',
      select: 'Sélectionnez une option',
      consent: 'J’accepte que mes données soient utilisées uniquement pour répondre à cette demande selon la',
      privacy: 'Politique de Confidentialité',
      submitWhatsapp: 'Préparer et envoyer via WhatsApp',
      contactSubmitWhatsapp: 'Envoyer le message via WhatsApp',
      okTitle: 'Demande prête à être envoyée !',
      okText:
        'Votre récapitulatif de réservation est prêt. Si WhatsApp ne s’est pas ouvert automatiquement, cliquez ci-dessous pour l’envoyer à Pedro.',
      okContactTitle: 'Message prêt à être envoyé !',
      okContactText:
        'Votre message est formaté. Utilisez les boutons ci-dessous pour ouvrir WhatsApp ou envoyer un email.',
      openWhatsapp: 'Ouvrir WhatsApp',
      sendEmail: 'Envoyer par Email',
      copyMessage: 'Copier le texte',
      copied: 'Copié !',
      again: 'Nouvelle demande',
      summaryTitle: 'Récapitulatif de la demande',
      err: {
        required: 'Ce champ est obligatoire.',
        email: 'Veuillez saisir un email valide.',
        phone: 'Veuillez saisir un numéro valide (min. 7 chiffres).',
        date: 'Choisissez aujourd’hui ou une date future.',
        passengers: 'Indiquez entre 1 et 6 passagers.',
        consent: 'Veuillez accepter la Politique de Confidentialité.',
      },
    },
    legal: {
      notice: {
        eyebrow: 'Informations légales',
        h1: 'Mentions Légales',
        s: [
          {
            h: 'Identification',
            p: 'Tuktukpedrolisbon — Pedro Azevedo Lemos, activité d’animation touristique enregistrée auprès de Turismo de Portugal sous le numéro RNAAT 67/2026.',
          },
          {
            h: 'Adresse et contact',
            p: 'Rua do Comércio, 39, 1100-150 Lisbonne, Portugal · Tél : +351 917 218 342 · Email : pedroazevedolemos@gmail.com.',
          },
          {
            h: 'Livre des réclamations',
            p: 'Conformément à la loi portugaise, le Livro de Reclamações électronique officiel est accessible depuis le pied de page.',
          },
        ],
      },
      privacy: {
        eyebrow: 'Protection des données',
        h1: 'Politique de Confidentialité',
        s: [
          {
            h: 'Responsable du traitement',
            p: 'Pedro Azevedo Lemos (Tuktukpedrolisbon), joignable à pedroazevedolemos@gmail.com.',
          },
          {
            h: 'Données collectées',
            p: 'Seules les informations saisies volontairement dans les formulaires (nom, email, téléphone et détails du circuit) sont utilisées pour répondre à votre demande.',
          },
          {
            h: 'Finalité',
            p: 'Vos données ne sont ni vendues ni cédées à des tiers à des fins commerciales.',
          },
          {
            h: 'Vos droits',
            p: 'Vous pouvez demander l’accès, la rectification ou la suppression de vos données à tout moment par email ou auprès de la CNPD.',
          },
        ],
      },
      terms: {
        eyebrow: 'Conditions générales',
        h1: 'Conditions Générales',
        s: [
          {
            h: 'Demandes de réservation',
            p: 'Les demandes envoyées depuis le site ne constituent pas une confirmation automatique ; la réservation est validée après confirmation et paiement anticipé.',
          },
          {
            h: 'Annulation et météo',
            p: 'Remboursement intégral jusqu’à 48 heures avant le départ. En cas de météo extrême, la visite peut être reportée ou annulée sans frais.',
          },
          {
            h: 'Tarifs',
            p: 'Les tarifs indiqués correspondent à la privatisation complète du TukTuk jusqu’à 6 passagers.',
          },
        ],
      },
    },
    footer: {
      tagline: 'Visites privées en TukTuk électrique à Lisbonne avec guide local certifié.',
      cert: 'Certificat Professionnel d’Animation Touristique · RNAAT 67/2026',
      navTitle: 'Navigation',
      toursTitle: 'Expériences',
      legalTitle: 'Mentions légales',
      legalNotice: 'Mentions Légales',
      privacy: 'Politique de Confidentialité',
      terms: 'Conditions Générales',
      complaints: 'Livro de Reclamações',
      copyright: '© 2026 Tuktukpedrolisbon · Tous droits réservés.',
    },
  },
};
