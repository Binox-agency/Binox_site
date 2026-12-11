(function () {
  'use strict';

  const STORAGE_KEY = 'binox_lang';

  const normalize = (str) => (str || '').replace(/\s+/g, ' ').trim();

  // Exact text translations (EN -> PT-PT)
  const TEXT_PT = {
    // Navbar & Footer
    'Home': 'Início',
    'Work': 'Projetos',
    'Services': 'Serviços',
    'About': 'Sobre',
    'Contact': 'Contacto',
    'Creative & strategic agency in Porto. Two perspectives, one vision.': 'Agência criativa e estratégica no Porto. Duas perspetivas, uma visão.',
    'Sitemap': 'Mapa do Site',
    'Agency': 'Agência',
    'Accepting work proposals': 'A aceitar propostas de trabalho',
    'Socials': 'Redes Sociais',
    'Start a project': 'Iniciar um projeto',
    '© 2026 Binox. Two perspectives, one vision.': '© 2026 Binox. Duas perspetivas, uma visão.',
    'Built by Binox': 'Desenvolvido pela Binox',

    // Index — Hero
    'Binox is a creative agency built on a simple structure: two ways of seeing every brief, one piece of work that carries both.':
      'A Binox é uma agência criativa assente numa estrutura simples: duas formas de olhar para cada briefing, um trabalho final que reúne ambas.',
    'Scroll to view work': 'Desça para ver os projetos',

    // Index — Selected Work
    'Selected work, shaped from both sides of the table': 'Projetos selecionados, moldados a partir de duas perspetivas',
    'A running set of brand, film and design projects — each one passed between two perspectives before it ships.':
      'Uma seleção de projetos de marca, vídeo e fotografia — cada um trabalhado sob duas perspetivas antes de ganhar vida.',
    'Event Capture · Recap Mockup': 'Captação de Evento · Recap Mockup',
    'Manhãs de Investimento · Video Editing': 'Manhãs de Investimento · Edição de Vídeo',
    'Commercial Photography · 4 Moments': 'Fotografia Comercial · 4 Momentos',
    'Event & Brand Photography · Porto': 'Fotografia de Evento & Marca · Porto',
    'Video Production · 2D Motion Graphics': 'Produção de Vídeo · Motion Graphics 2D',
    'Video Production · 2D Motion': 'Produção de Vídeo · Motion 2D',
    'Storefront Promotional Video · Chaves': 'Vídeo Promocional de Montra · Chaves',
    'Farmácia Martins — Storefront Promotional Video': 'Farmácia Martins — Vídeo Promocional de Montra',
    'Farmácia Martins — Storefront Promotional Video:': 'Farmácia Martins — Vídeo Promocional de Montra:',
    'Video production and 2D motion graphics created for the street-facing window display of Farmácia Martins in Chaves. Designed for silent, continuous loop playback, the piece combines real-world pharmacy scenes with bold, high-contrast brand graphics to showcase over 60 years of community trust and core pharmaceutical services—including personalized medication management, health monitoring, and vaccination—capturing the attention of passersby at a glance.':
      'Produção de vídeo e motion graphics 2D criados para a montra de rua da Farmácia Martins, em Chaves. Pensado para reprodução contínua em loop e sem som, o vídeo combina cenas reais da farmácia com grafismos de marca marcantes e de elevado contraste para destacar mais de 60 anos de confiança na comunidade e os principais serviços farmacêuticos — incluindo gestão personalizada da medicação, monitorização de saúde e vacinação — captando a atenção de quem passa num instante.',
    'View all work': 'Ver todos os projetos',

    // Index — What We Offer
    'Our Capabilities': 'As Nossas Capacidades',
    '04 Core Disciplines · Porto': '04 Disciplinas Principais · Porto',
    'Explore full services': 'Explorar todos os serviços',
    '01 / Main Focus · Motion & Production': '01 / Foco Principal · Vídeo & Produção',
    'Photo & Video Production': 'Produção de Foto & Vídeo',
    'Cinematography, commercial photography, studio production, video editing, and motion graphics crafted to tell your brand\'s story with high-impact visual quality.':
      'Cinematografia, fotografia comercial, produção em estúdio, edição de vídeo e motion graphics pensados para contar a história da sua marca com elevado impacto visual.',
    'Cinematography & Event Recaps': 'Cinematografia & Resumos de Eventos',
    'Commercial & Brand Photography': 'Fotografia Comercial & de Marca',
    'Post-Production & Video Editing': 'Pós-Produção & Edição de Vídeo',
    'Studio & Podcast Production': 'Produção de Estúdio & Podcast',
    '02 / Strategy': '02 / Estratégia',
    'Marketing Strategy': 'Estratégia de Marketing',
    'Brand positioning, content strategy, and market mapping to build a strong foundation before a single frame is shot.':
      'Posicionamento de marca, estratégia de conteúdo e mapeamento de mercado para construir uma base sólida antes do primeiro plano.',
    'Positioning': 'Posicionamento',
    'Content Strategy': 'Estratégia de Conteúdo',
    'Market Mapping': 'Mapeamento de Mercado',
    '03 / Creativity': '03 / Criatividade',
    'Branding & Design': 'Branding & Design',
    'Identity systems, naming, visual guidelines, and design executions that give your strategic positioning a face.':
      'Sistemas de identidade, naming, normas visuais e design que dão rosto ao seu posicionamento estratégico.',
    'Visual Identity': 'Identidade Visual',
    'Guidelines': 'Normas Visuais',
    '04 / Growth': '04 / Crescimento',
    'Digital Growth': 'Crescimento Digital',
    'Social media management, Meta Ads, and email marketing structured to reach your audience and drive measurable results.':
      'Gestão de redes sociais, Meta Ads e email marketing estruturados para alcançar o seu público e gerar resultados mensuráveis.',
    'Social Media': 'Redes Sociais',

    // Index — Contact
    'Get in touch': 'Fale connosco',
    'Have a project in mind?': 'Tem um projeto em mente?',
    'Your name': 'O seu nome',
    'Email address': 'Endereço de email',
    'Message': 'Mensagem',
    'Send message': 'Enviar mensagem',
    'Sending...': 'A enviar...',
    'Your email has been sent!': 'A sua mensagem foi enviada!',
    'Thank you for reaching out — we\'ve received your message and will get back to you shortly. Don\'t forget to follow our socials to stay updated on our latest work!':
      'Obrigado por entrar em contacto — recebemos a sua mensagem e responderemos o mais brevemente possível. Não se esqueça de seguir as nossas redes sociais para acompanhar os nossos projetos mais recentes!',
    'Follow on Instagram': 'Seguir no Instagram',
    'Send another message': 'Enviar outra mensagem',
    'Location': 'Localização',
    'Founded by': 'Fundada por',
    'Two brothers, one agency': 'Dois irmãos, uma agência',

    // Work Page
    'Our Portfolio': 'O Nosso Portfólio',
    'Everything we\'ve built, shaped by two perspectives.': 'Tudo o que construímos, moldado por duas perspetivas.',
    'Event coverage, commercial & real estate photography, and post-production projects.':
      'Cobertura de eventos, fotografia comercial e imobiliária, e projetos de pós-produção.',
    'All (9)': 'Todos (9)',
    'Photo (6)': 'Fotografia (6)',
    'Video (3)': 'Vídeo (3)',
    'Event Coverage · Prévoir Portugal': 'Cobertura de Evento · Prévoir Portugal',
    'Event Coverage · Legatum Gest': 'Cobertura de Evento · Legatum Gest',
    'Real Estate Photography · 7 Apartments · Porto': 'Fotografia Imobiliária · 7 Apartamentos · Porto',
    'Back to Work': 'Voltar aos Projetos',
    'Ready to build something?': 'Pronto para criar algo connosco?',

    // Services Page
    'Our Services': 'Os Nossos Serviços',
    'Strategic thinking meets purposeful creativity.': 'O pensamento estratégico encontra a criatividade com propósito.',
    'We work as an extension of your team, combining high-end audiovisual production with strategic positioning and digital growth.':
      'Trabalhamos como uma extensão da sua equipa, combinando produção audiovisual de excelência com posicionamento estratégico e crescimento digital.',
    '01 · Core Flagship Service': '01 · Serviço Principal',
    'High-end visual production from concept to final cut. Combining cinema camera equipment, commercial lighting direction, and expert post-production to capture events, retail spaces, and brand stories that stand out.':
      'Produção visual de topo, do conceito ao corte final. Combinamos equipamento de cinema, direção de iluminação comercial e pós-produção especializada para captar eventos, espaços de retalho e histórias de marca que se destacam.',
    'View Production Work': 'Ver Projetos de Produção',
    '4K commercial direction, event coverage, brand documentaries & executive interviews.':
      'Direção comercial em 4K, cobertura de eventos, documentários de marca e entrevistas executivas.',
    'Retail coverage, architectural & store shoots, events, and lifestyle photography.':
      'Cobertura de retalho, fotografia arquitetónica e de loja, eventos e fotografia lifestyle.',
    'Post-Production & Editing': 'Pós-Produção & Edição',
    'Dynamic narrative pacing, color grading, sound design & social-ready cutdowns.':
      'Ritmo narrativo dinâmico, correção de cor, design de som e formatos otimizados para redes sociais.',
    'Multi-cam studio recording, lighting setup, audio engineering & clip packages.':
      'Gravação multicâmara em estúdio, montagem de iluminação, engenharia de áudio e pacotes de clips.',
    'Brand positioning, content strategy, and market mapping to build a solid foundation before a single frame is shot.':
      'Posicionamento de marca, estratégia de conteúdo e mapeamento de mercado para construir uma base sólida antes do primeiro plano.',
    'Market Mapping & Positioning': 'Mapeamento de Mercado & Posicionamento',
    'Content & Brand Storytelling': 'Conteúdo & Storytelling de Marca',
    'Acquisition Funnel Planning': 'Planeamento de Funis de Aquisição',
    'Performance & KPI Benchmarks': 'Métricas de Desempenho & KPIs',
    'Identity systems, naming, visual guidelines, and digital design executions that give your positioning a recognizable face.':
      'Sistemas de identidade, naming, normas visuais e design digital que dão um rosto reconhecível ao seu posicionamento.',
    'Visual Identity & Logo Systems': 'Identidade Visual & Sistemas de Logótipo',
    'Brand Guidelines & Collateral': 'Normas de Marca & Suportes Gráficos',
    'Web & UI/UX Design': 'Web & Design UI/UX',
    'Motion & Graphic Assets': 'Motion & Ativos Gráficos',
    'Digital Marketing': 'Marketing Digital',
    'Social media management, Meta Ads, and email campaigns engineered to distribute your content and drive measurable growth.':
      'Gestão de redes sociais, Meta Ads e campanhas de email estruturadas para distribuir o seu conteúdo e impulsionar um crescimento mensurável.',
    'Social Media Management': 'Gestão de Redes Sociais',
    'Meta & Paid Media Campaigns': 'Campanhas Meta & Publicidade Paga',
    'Email Marketing Automations': 'Automações de Email Marketing',
    'Analytics & ROI Optimization': 'Analítica & Otimização de ROI',
    'Ready to grow your brand?': 'Pronto para fazer crescer a sua marca?',

    // About Page
    'About Us': 'Sobre Nós',
    'About our agency': 'Sobre a nossa agência',
    'Binox is a creative and strategic agency founded by twin brothers Tyler and Jonathan Claro in Porto. We bridge high-level marketing strategy with high-impact visual production so every project is built to perform.':
      'A Binox é uma agência criativa e estratégica fundada pelos irmãos gémeos Tyler e Jonathan Claro no Porto. Unimos estratégia de marketing de alto nível com produção visual de forte impacto para que cada projeto seja construído para gerar resultados.',
    'Get Started': 'Começar Projeto',
    'View Work': 'Ver Projetos',
    'Strategy-to-production alignment': 'Alinhamento entre estratégia e produção',
    'Brands & businesses worked with': 'Marcas e empresas com quem trabalhámos',
    'Real-world projects delivered': 'Projetos reais entregues',
    'Perspective 01 · Strategy & Growth': 'Perspetiva 01 · Estratégia & Crescimento',
    'Perspective 02 · Story & Craft': 'Perspetiva 02 · História & Ofício',
    'Two Perspectives': 'Duas Perspetivas',
    'Unlock our dual expertise to drive success across industries.':
      'Combine a nossa dupla especialização para impulsionar o sucesso em qualquer setor.',
    'Every brief passes between two complementary lenses — pairing Tyler\'s marketing management and funnel strategy (IPAM Porto) with Jonathan\'s cinematography, photography, and visual direction (UMAIA).':
      'Cada briefing passa por duas lentes complementares — combinando a gestão de marketing e estratégia de funis do Tyler (IPAM Porto) com a cinematografia, fotografia e direção visual do Jonathan (UMAIA).',
    'Photo & video production': 'Produção de foto e vídeo',
    'Customized brand strategy': 'Estratégia de marca à medida',
    'Event & retail coverage': 'Cobertura de eventos e retalho',
    'Post-production & editing': 'Pós-produção e edição',
    'Visual identity systems': 'Sistemas de identidade visual',
    'Paid media & digital growth': 'Publicidade paga e crescimento digital',
    'Our Pillars': 'Os Nossos Pilares',
    'Our approach: key principles that shape our work': 'A nossa abordagem: princípios essenciais que moldam o nosso trabalho',
    'Discover the core principles behind every Binox project. Each deliverable reflects our commitment to strategic clarity and visual excellence.':
      'Conheça os princípios fundamentais por detrás de cada projeto da Binox. Cada entrega reflete o nosso compromisso com a clareza estratégica e a excelência visual.',
    'Strategy Before Execution': 'Estratégia Antes da Execução',
    'We map out positioning, audience, and objectives first so every frame we shoot serves a clear commercial goal.':
      'Definimos primeiro o posicionamento, o público e os objetivos para que cada plano captado sirva uma meta comercial clara.',
    'Excellence in Visual Craft': 'Excelência no Ofício Visual',
    'From 4K event recaps to commercial store photography, every asset is lit, captured, and graded to the highest standards.':
      'De vídeos resumo de eventos em 4K a fotografia comercial de loja, cada ativo é iluminado, captado e tratado aos mais altos padrões.',
    'Direct Founder Partnership': 'Parceria Direta com os Fundadores',
    'No bloated agency layers. You work directly with both brothers from initial discovery to final delivery.':
      'Sem camadas burocráticas de agência. Trabalha diretamente com os dois irmãos desde o diagnóstico inicial até à entrega final.',
    'Clients & Collaborations': 'Clientes & Colaborações',
    'Trusted by brands, companies, and networks.': 'Com a confiança de marcas, empresas e redes.',
    'Ready to partner with us?': 'Pronto para trabalhar connosco?',

    // Blog & Article Pages
    'Journal': 'Jornal',
    'Notes from the agency.': 'Notas da agência.',
    'Thoughts on craft, strategy, and the space between two perspectives. How we work, what we build, and why we build it.':
      'Reflexões sobre ofício, estratégia e o espaço entre duas perspetivas. Como trabalhamos, o que construímos e porquê.',
    'Craft': 'Ofício',
    'Strategy': 'Estratégia',
    'Process': 'Processo',
    'Growth': 'Crescimento',
    'Design': 'Design',
    'Motion': 'Vídeo',
    'Why every project gets a second pair of eyes': 'Porque é que cada projeto passa por um segundo par de olhos',
    'A look into our internal review process and why separating the strategy from the visual execution initially creates a stronger final piece.':
      'Um olhar sobre o nosso processo interno de revisão e porque separar inicialmente a estratégia da execução visual cria um resultado final mais forte.',
    'Positioning before production, always': 'Posicionamento antes da produção, sempre',
    'It\'s easy to jump straight into making things look good. Here is why we insist on defining the "who" and "why" before picking up a camera.':
      'É fácil avançar logo para a parte estética. Eis porque insistimos em definir o "quem" e o "porquê" antes de pegar numa câmara.',
    'Inside Binox: how a brief moves between us': 'Dentro da Binox: como um briefing circula entre nós',
    'From the initial discovery call to final delivery. A transparent breakdown of how two brothers pass a project back and forth.':
      'Da chamada inicial de descoberta até à entrega final. Uma explicação transparente de como dois irmãos trabalham cada projeto em conjunto.',
    'The difference between an audience and a community': 'A diferença entre uma audiência e uma comunidade',
    'Growth isn\'t just about reaching more people. It\'s about reaching the right people and keeping them engaged over the long term.':
      'Crescer não é apenas chegar a mais pessoas. É chegar às pessoas certas e mantê-las envolvidas a longo prazo.',
    'Building identity systems that scale': 'Construir sistemas de identidade preparados para escalar',
    'A logo is just the beginning. We explore how to build comprehensive visual guidelines that remain consistent across every touchpoint.':
      'Um logótipo é apenas o começo. Exploramos como construir normas visuais completas que se mantêm consistentes em todos os pontos de contacto.',
    'Behind the scenes: High-Impact Event Coverage': 'Nos bastidores: Cobertura de Eventos de Alto Impacto',
    'Camera movement, lighting adaptation, and post-production workflows for turning live corporate and cultural events into lasting brand assets.':
      'Movimento de câmara, adaptação de iluminação e pós-produção para transformar eventos corporativos e culturais em ativos duradouros de marca.',
    'Back to Journal': 'Voltar ao Jornal',
    'Previous Article': 'Artigo Anterior',
    'Next Article': 'Artigo Seguinte',
    'Up Next · More Projects': 'A Seguir · Mais Projetos',
    'Two Perspectives · One Vision': 'Duas Perspetivas · Uma Visão',
    'Binox Agency · View Project': 'Binox Agency · Ver Projeto',

    // Links Hub Page (/links)
    'Creative & strategic agency in Porto. Photo & video production, marketing strategy, branding, and digital growth.':
      'Agência criativa e estratégica no Porto. Produção de foto & vídeo, estratégia de marketing, branding e crescimento digital.',
    'Story & Craft': 'História & Ofício',
    'Strategy & Systems': 'Estratégia & Sistemas',
    'Explore & Connect': 'Explorar & Contactar',
    'Official Website': 'Website Oficial',
    'binoxagency.com — Portfolio, services & studio': 'binoxagency.com — Portfólio, serviços e agência',
    '@binox.agency — Latest shoots & behind the scenes': '@binox.agency — Projetos recentes e bastidores',
    'Call Us': 'Ligar',
    'Send us a quick message right here and we\'ll reply shortly.':
      'Envie-nos uma mensagem rápida aqui mesmo e responderemos em breve.',
    'Link copied': 'Link copiado'
  };

  // Rich HTML replacements (elements with nested tags like <span> or <b>)
  const RICH_SELECTORS_PT = [
    {
      selector: '.hero-tag',
      pt: 'Duas perspetivas. <span class="half b">Uma visão.</span>'
    },
    {
      selector: '.hub-tagline',
      pt: 'Duas perspetivas. <span class="accent">Uma visão.</span>'
    },
    {
      selector: '#perspectives .offer-head h2',
      pt: 'O que <span class="accent">oferecemos</span>'
    }
  ];

  // Placeholder translations
  const PLACEHOLDERS_PT = {
    'Jane Doe': 'João Silva',
    'jane@company.com': 'joao@empresa.pt',
    'Tell us about the project': 'Fale-nos sobre o seu projeto'
  };

  // Document <title> translations
  const TITLES_PT = {
    'Binox — Two perspectives. One vision.': 'Binox — Duas perspetivas. Uma visão.',
    'Work — Binox': 'Projetos — Binox',
    'Services — Binox': 'Serviços — Binox',
    'About — Binox': 'Sobre — Binox',
    'Blog — Binox': 'Jornal — Binox',
    'Article — Binox Agency': 'Artigo — Binox Agency',
    'Links — Binox': 'Contactos & Links — Binox'
  };

  // Marquee items (contain <b> and <span class="sep">/</span>)
  const MARQUEE_HTML_PT = {
    '<b>Event Coverage</b> &amp; Video Recap <span class="sep">/</span>': '<b>Cobertura de Eventos</b> &amp; Vídeo Recap <span class="sep">/</span>',
    'Studio &amp; Podcast Production <span class="sep">/</span>': 'Produção de Estúdio &amp; Podcast <span class="sep">/</span>',
    'Retail &amp; Brand Coverage <span class="sep">/</span>': 'Cobertura de Retalho &amp; Marca <span class="sep">/</span>',
    'Commercial Photography <span class="sep">/</span>': 'Fotografia Comercial <span class="sep">/</span>'
  };

  // Hero names (contain <b>01</b>)
  const HERO_NAMES_HTML_PT = {
    '<b>01</b> — Story &amp; Craft': '<b>01</b> — História &amp; Ofício',
    '<b>02</b> — Strategy &amp; Systems': '<b>02</b> — Estratégia &amp; Sistemas'
  };

  let originalTitle = null;

  const getSavedLang = () => {
    try {
      const param = new URLSearchParams(window.location.search).get('lang');
      if (param === 'pt' || param === 'en') return param;
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'pt' ? 'pt' : 'en';
    } catch (e) {
      return 'en';
    }
  };

  const translateTextNodes = (root, lang) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'SVG') {
          return NodeFilter.FILTER_REJECT;
        }
        if (parent.closest('.lang-toggle')) return NodeFilter.FILTER_REJECT;
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    let current;
    while ((current = walker.nextNode())) {
      nodes.push(current);
    }

    nodes.forEach((textNode) => {
      if (textNode._binoxOrigEn === undefined) {
        textNode._binoxOrigEn = textNode.nodeValue;
      }
      const orig = textNode._binoxOrigEn;
      if (lang === 'en') {
        if (textNode.nodeValue !== orig) {
          textNode.nodeValue = orig;
        }
        return;
      }

      const trimmed = normalize(orig);
      const translated = TEXT_PT[trimmed];
      if (translated) {
        const leadingSpace = /^\s/.test(orig) ? ' ' : '';
        const trailingSpace = /\s$/.test(orig) ? ' ' : '';
        textNode.nodeValue = leadingSpace + translated + trailingSpace;
      }
    });
  };

  const translateRichElements = (lang) => {
    RICH_SELECTORS_PT.forEach(({ selector, pt }) => {
      document.querySelectorAll(selector).forEach((el) => {
        if (el.dataset.binoxOrigHtml === undefined) {
          el.dataset.binoxOrigHtml = el.innerHTML;
        }
        el.innerHTML = lang === 'pt' ? pt : el.dataset.binoxOrigHtml;
      });
    });

    document.querySelectorAll('.marquee-item').forEach((el) => {
      if (el.dataset.binoxOrigHtml === undefined) {
        el.dataset.binoxOrigHtml = el.innerHTML.trim();
      }
      if (lang === 'en') {
        el.innerHTML = el.dataset.binoxOrigHtml;
      } else {
        const key = normalize(el.dataset.binoxOrigHtml);
        if (MARQUEE_HTML_PT[key]) {
          el.innerHTML = MARQUEE_HTML_PT[key];
        }
      }
    });

    document.querySelectorAll('.hero-names > span').forEach((el) => {
      if (el.dataset.binoxOrigHtml === undefined) {
        el.dataset.binoxOrigHtml = el.innerHTML.trim();
      }
      if (lang === 'en') {
        el.innerHTML = el.dataset.binoxOrigHtml;
      } else {
        const key = normalize(el.dataset.binoxOrigHtml);
        if (HERO_NAMES_HTML_PT[key]) {
          el.innerHTML = HERO_NAMES_HTML_PT[key];
        }
      }
    });
  };

  const translatePlaceholders = (lang) => {
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((el) => {
      if (el.dataset.binoxOrigPh === undefined) {
        el.dataset.binoxOrigPh = el.getAttribute('placeholder') || '';
      }
      if (lang === 'en') {
        el.setAttribute('placeholder', el.dataset.binoxOrigPh);
      } else if (PLACEHOLDERS_PT[el.dataset.binoxOrigPh]) {
        el.setAttribute('placeholder', PLACEHOLDERS_PT[el.dataset.binoxOrigPh]);
      }
    });
  };

  const translateTitle = (lang) => {
    if (originalTitle === null) {
      originalTitle = document.title;
    }
    if (lang === 'en') {
      document.title = originalTitle;
    } else if (TITLES_PT[originalTitle]) {
      document.title = TITLES_PT[originalTitle];
    }
  };

  const syncToggleUI = (lang) => {
    const formLang = document.getElementById('form-lang');
    if (formLang) formLang.value = lang;
    const toggle = document.getElementById('lang-toggle');
    if (!toggle) return;
    toggle.setAttribute('data-lang', lang);
    toggle.querySelectorAll('.lang-opt').forEach((btn) => {
      const active = btn.getAttribute('data-set-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  };

  const applyLanguage = (lang, root = document.body) => {
    const targetLang = lang === 'pt' ? 'pt' : 'en';
    document.documentElement.lang = targetLang === 'pt' ? 'pt-PT' : 'en';
    if (root === document.body) {
      translateTitle(targetLang);
      translateRichElements(targetLang);
      translatePlaceholders(targetLang);
    }
    if (root) {
      translateTextNodes(root, targetLang);
    }
    syncToggleUI(targetLang);
  };

  const setLang = (lang) => {
    const targetLang = lang === 'pt' ? 'pt' : 'en';
    try {
      localStorage.setItem(STORAGE_KEY, targetLang);
    } catch (e) {}
    applyLanguage(targetLang, document.body);
    window.dispatchEvent(new CustomEvent('binox:langchange', { detail: { lang: targetLang } }));
  };

  const t = (enStr) => {
    if (getSavedLang() !== 'pt') return enStr;
    return TEXT_PT[normalize(enStr)] || enStr;
  };

  window.BinoxI18n = {
    getLang: getSavedLang,
    setLang,
    applyTo: (root) => applyLanguage(getSavedLang(), root || document.body),
    t
  };

  const boot = () => {
    const lang = getSavedLang();
    syncToggleUI(lang);
    if (lang === 'pt') {
      applyLanguage('pt', document.body);
    }
    // Re-apply once right after navbar/footer finish injecting if needed
    setTimeout(() => {
      const currentLang = getSavedLang();
      syncToggleUI(currentLang);
      if (currentLang === 'pt') {
        applyLanguage('pt', document.body);
      }
    }, 60);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
