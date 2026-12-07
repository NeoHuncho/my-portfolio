export type Locale = 'en' | 'fr';

type ObjectInfo = { title: string; body: string };

/** How I work, the hero's three pieces, from day to night. */
type TrioId = 'ticket' | 'agents' | 'night';

export type TranslationStrings = {
  nav: {
    playground: string;
    shorts: string;
    experience: string;
    sideProjects: string;
    menu: string;
    close: string;
    cv: string;
  };
  hero: {
    eyebrow: string;
    /** The photo by my name: a click shows it bigger. */
    viewPhoto: string;
    role: string;
    tagline: string;
    /** What a recruiter checks first: where I am, my permit, my languages. */
    facts: string[];
    /** My best number, linking down to Shorts Studio. */
    stat: { value: string; label: string; source: string };
    primaryCta: string;
    secondaryCta: string;
    closeInfo: string;
    /** The robot's callout: start and stop it driving after the pointer. */
    robotFollow: string;
    robotStop: string;
    /** Phones: the desk follows the phone's tilt once switched on. */
    tiltOff: string;
    tiltOn: string;
    /** Phones: step through the desk's stories from the docked card. */
    previous: string;
    next: string;
    /** How I work: the three pieces the desk opens on, labelled, and the phone's turntable. */
    trio: {
      /** Names the three together, for screen readers. */
      label: string;
      steps: Record<TrioId, string>;
      /** What each comes down to, on its label. */
      headline: Record<TrioId, string>;
      /** Phones: short stories, in place of the desk's longer ones. */
      caption: Record<TrioId, string>;
      /** The turntable's hint, and its label for screen readers. */
      turnHint: string;
    };
    objects: Record<
      | 'ticket'
      | 'keys'
      | 'agents'
      | 'oss'
      | 'server'
      | 'sport'
      | 'mountain'
      | 'robot'
      | 'night'
      | 'flags'
      | 'strategy',
      ObjectInfo
    >;
  };
  experience: {
    eyebrow: string;
    title: string;
    present: string;
    /** Every role so far was full time. */
    fullTime: string;
    built: string;
    ai: string;
    stack: string;
    visit: string;
    confidential: string;
    conceptArt: string;
    previous: string;
    next: string;
  };
  shorts: {
    eyebrow: string;
    title: string;
    summary: string;
    stats: Array<{ value: string; label: string }>;
    /** The steps the agents run, in order, on the pipeline card. */
    pipeline: string[];
    pipelineLabel: string;
    built: ObjectInfo[];
    watch: string;
  };
  sideProjects: {
    eyebrow: string;
    title: string;
    stars: (count: number) => string;
    source: string;
    /** On a card that opens a project's bigger view. */
    open: string;
    close: string;
    archived: string;
    desktopFrame: string;
    phoneFrame: string;
    loadingGame: string;
  };
  footer: {
    title: string;
    body: string;
    email: string;
    builtWith: string;
  };
  language: {
    name: string;
    toggleLabel: string;
  };
  palette: {
    title: string;
    trigger: string;
    placeholder: string;
    close: string;
    groups: Record<
      'recent' | 'navigate' | 'actions' | 'experience' | 'sideProjects' | 'links',
      string
    >;
    playground: string;
    cv: string;
    copyEmail: string;
    copied: string;
    emailMe: string;
    switchLanguage: string;
    source: (name: string) => string;
    contribution: string;
    results: (count: number) => string;
    empty: (query: string) => string;
    emptyHint: string;
    keys: { navigate: string; open: string; close: string };
  };
};

export const translations: Record<Locale, TranslationStrings> = {
  en: {
    nav: {
      playground: 'Playground',
      shorts: 'Shorts Studio',
      experience: 'Experience',
      sideProjects: 'Side projects',
      menu: 'Open menu',
      close: 'Close menu',
      cv: 'CV',
    },
    hero: {
      eyebrow: 'William Guinaudie',
      viewPhoto: 'See my photo',
      role: 'Forward Deployed Engineer',
      tagline:
        'Full-stack engineer. I build products with AI agents, and agent systems that run in production.',
      facts: ['Lausanne, Switzerland', 'Swiss B permit', 'English and French, both native'],
      stat: {
        value: '40M',
        label: 'views in 30 days',
        source: 'Shorts Studio, my AI video agents, on TikTok and YouTube',
      },
      primaryCta: 'See my experience',
      secondaryCta: 'Download CV',
      closeInfo: 'Close',
      robotFollow: 'Follow my mouse',
      robotStop: 'Stop following',
      tiltOff: 'Tilt to play',
      tiltOn: 'Tilt on',
      previous: 'Previous',
      next: 'Next',
      trio: {
        label: 'How I work with AI agents',
        steps: { ticket: 'Day shift', agents: 'Coding agents', night: 'Night shift' },
        headline: {
          ticket: 'I make the decisions',
          agents: 'Agents write the code',
          night: 'Agents explore overnight',
        },
        turnHint: 'Swipe to turn it',
        caption: {
          ticket:
            'By day, I make the architecture decisions with the team. Agents explore the code with me and draft plans that I edit until they hold up.',
          agents:
            'A modded Claude Code is my main driver, with Codex and Antigravity wired in, and OpenRouter for any other model. Each takes the work it does best and checks the others’.',
          night:
            'Overnight, agents triage feedback and errors, and explorers hunt for security issues and performance wins. In the morning, I decide.',
        },
      },
      objects: {
        ticket: {
          title: 'Day shift',
          body: 'By day, I make the architecture decisions with the team. Agents extend my thinking: they explore the code with me and draft plans that I edit until they hold up.',
        },
        keys: {
          title: 'Keyboard shortcuts',
          body: 'I would rather press a key than reach for the mouse. Press / to search this site.',
        },
        agents: {
          title: 'Coding agents',
          body: 'A modded Claude Code is my main driver, with Codex and Antigravity wired in to make full use of each subscription, and OpenRouter for any other model. Each takes the work it does best and checks the others’.',
        },
        oss: {
          title: 'Open source',
          body: 'I run my own forks of several open-source projects, tailored to how I work, and contribute upstream when I can.',
        },
        server: {
          title: 'Homelab',
          body: 'I love hardware in general. I self-host what I can on my homelab, and my side projects can be self-hosted too.',
        },
        sport: {
          title: 'Walk and talk',
          body: 'I love to move. At my standing desk I walk on a walking pad and dictate much of what I write.',
        },
        mountain: {
          title: 'Switzerland',
          body: 'My favourite place is the mountains, so ending up in Switzerland worked out suspiciously well. Swiss B permit: already sorted.',
        },
        robot: {
          title: 'Automation, at home too',
          body: 'I automate where it makes sense, at home too: agent workflows take care of the repetitive bits of my personal life.',
        },
        night: {
          title: 'Night shift',
          body: 'Overnight, scheduled agents triage feedback and errors, and explorers hunt for security issues and performance wins. In the morning, I decide.',
        },
        flags: {
          title: 'British and French',
          body: 'I am a dual British and French citizen, and both English and French are native to me. My German is A2 (school level).',
        },
        strategy: {
          title: 'Strategy games',
          body: 'I love strategy games: thinking a few turns ahead, then adapting when the other side moves. I design my own on GameHub.',
        },
      },
    },
    shorts: {
      eyebrow: '02 · Current project',
      title: 'AI agents that make and publish short videos.',
      summary:
        'Shorts Studio’s agents make each video end to end, from research to upload, and its YouTube channel is monetised.',
      stats: [
        { value: '40M', label: 'views in 30 days on TikTok and YouTube' },
        { value: '3', label: 'AI providers orchestrated: Anthropic, OpenAI, Google' },
      ],
      pipeline: ['Research', 'Script', 'Voice', '3D', 'Edit', 'Render', 'Review', 'Upload'],
      pipelineLabel: 'What the agents do for each video',
      built: [
        {
          title: 'Multi-model orchestration',
          body: 'Each step runs on the model and reasoning effort that does it best for its cost, across Claude, GPT and Gemini.',
        },
        {
          title: 'Cost control',
          body: 'Shorts Studio estimates every job, logs costs per video and routes work between providers to get the most from each subscription.',
        },
        {
          title: 'Evals and cross-review',
          body: 'Automated checks run on every render, and models from different providers review each other’s work.',
        },
        {
          title: 'Feedback becomes rules',
          body: 'My notes and rejections on Shorts Studio videos become rules for the next run.',
        },
      ],
      watch: 'Watch on',
    },
    experience: {
      eyebrow: '03 · Experience',
      title: 'Five years building web and mobile products.',
      present: 'Now',
      fullTime: 'Full time',
      built: 'What I built',
      ai: 'How I used AI',
      stack: 'Stack',
      visit: 'Visit',
      confidential: 'Client work is confidential: illustrations only.',
      conceptArt: 'Concept art of the financial-planning app',
      previous: 'Previous screen',
      next: 'Next screen',
    },
    sideProjects: {
      eyebrow: '04 · Side projects',
      title: 'Open-source projects I built.',
      stars: (count) => `${count}+ stars`,
      source: 'Source code',
      open: 'Open',
      close: 'Close',
      archived: 'Archived',
      desktopFrame: 'GameHub · desktop',
      phoneFrame: 'GameHub · phone',
      loadingGame: 'Opening GameHub…',
    },
    footer: {
      title: 'Building a team that works with AI agents?',
      body: 'I am open to forward deployed and full-stack roles in Switzerland.',
      email: 'Email me',
      builtWith: 'Built with Next.js, React Three Fiber and Rapier.',
    },
    language: {
      name: 'EN',
      toggleLabel: 'Passer en français',
    },
    palette: {
      title: 'Search this site',
      trigger: 'Search',
      placeholder: 'Search or jump to…',
      close: 'Close',
      groups: {
        recent: 'Recent',
        navigate: 'Navigate',
        actions: 'Actions',
        experience: 'Experience',
        sideProjects: 'Side projects',
        links: 'Links',
      },
      playground: 'The desk at the top of the page',
      cv: 'Download CV',
      copyEmail: 'Copy email address',
      copied: 'Copied',
      emailMe: 'Email me',
      switchLanguage: 'Switch to French',
      source: (name) => `${name} source code`,
      contribution: 'Open source contribution',
      results: (count) => (count === 1 ? '1 result' : `${count} results`),
      empty: (query) => `No results for “${query}”`,
      emptyHint: 'Try “CV”, “GitHub” or “Pomi”.',
      keys: { navigate: 'navigate', open: 'open', close: 'close' },
    },
  },
  fr: {
    nav: {
      playground: 'Playground',
      shorts: 'Shorts Studio',
      experience: 'Expérience',
      sideProjects: 'Projets perso',
      menu: 'Ouvrir le menu',
      close: 'Fermer le menu',
      cv: 'CV',
    },
    hero: {
      eyebrow: 'William Guinaudie',
      viewPhoto: 'Voir ma photo',
      role: 'Forward Deployed Engineer',
      tagline:
        'Développeur full-stack. Je construis des produits avec des agents IA, et des systèmes d’agents qui tournent en production.',
      facts: ['Lausanne, Suisse', 'Permis B', 'Bilingue français-anglais'],
      stat: {
        value: '40 M',
        label: 'de vues en 30 jours',
        source: 'Shorts Studio, mes agents vidéo IA, sur TikTok et YouTube',
      },
      primaryCta: 'Voir mon expérience',
      secondaryCta: 'Télécharger le CV',
      closeInfo: 'Fermer',
      robotFollow: 'Suivre ma souris',
      robotStop: 'Arrêter de suivre',
      tiltOff: 'Incliner pour jouer',
      tiltOn: 'Inclinaison active',
      previous: 'Précédent',
      next: 'Suivant',
      trio: {
        label: 'Comment je travaille avec les agents IA',
        steps: { ticket: 'Équipe de jour', agents: 'Agents de code', night: 'Équipe de nuit' },
        turnHint: 'Fais-le tourner',
        headline: {
          ticket: 'Je prends les décisions',
          agents: 'Les agents écrivent le code',
          night: 'La nuit, les agents explorent',
        },
        caption: {
          ticket:
            'Le jour, je prends les décisions d’architecture avec l’équipe. Les agents explorent le code avec moi et rédigent des plans que je retravaille jusqu’à ce qu’ils tiennent la route.',
          agents:
            'Une version moddée de Claude Code est mon outil principal, avec Codex et Antigravity intégrés, et OpenRouter pour tout autre modèle. Chacun prend ce qu’il fait le mieux et vérifie les autres.',
          night:
            'La nuit, des agents trient retours et erreurs, et des explorateurs traquent failles de sécurité et gains de performance. Le matin, je décide.',
        },
      },
      objects: {
        ticket: {
          title: 'L’équipe de jour',
          body: 'Le jour, je prends les décisions d’architecture avec l’équipe. Les agents prolongent ma réflexion : ils explorent le code avec moi et rédigent des plans que je retravaille jusqu’à ce qu’ils tiennent la route.',
        },
        keys: {
          title: 'Raccourcis clavier',
          body: 'Je préfère une touche à la souris. Appuie sur / pour chercher sur le site.',
        },
        agents: {
          title: 'Agents de code',
          body: 'Une version moddée de Claude Code est mon outil principal, avec Codex et Antigravity intégrés pour exploiter pleinement chaque abonnement, et OpenRouter pour tout autre modèle. Chacun prend ce qu’il fait le mieux et vérifie le travail des autres.',
        },
        oss: {
          title: 'Open source',
          body: 'J’entretiens mes propres forks de plusieurs projets open source, adaptés à ma façon de travailler, et je contribue quand je peux.',
        },
        server: {
          title: 'Homelab',
          body: 'Passionné de hardware en général, j’auto-héberge ce que je peux sur mon homelab, et mes projets perso peuvent l’être aussi.',
        },
        sport: {
          title: 'Marcher et parler',
          body: 'J’adore bouger. À mon bureau debout, je marche sur un tapis de marche et je dicte une bonne partie de ce que j’écris.',
        },
        mountain: {
          title: 'La Suisse',
          body: 'Quand on préfère la montagne à tout le reste, finir en Suisse, ça tombe étrangement bien. Permis B : déjà en poche.',
        },
        robot: {
          title: 'L’automatisation, à la maison aussi',
          body: 'J’automatise là où ça a du sens, à la maison aussi : des workflows d’agents s’occupent des tâches répétitives de ma vie perso.',
        },
        night: {
          title: 'L’équipe de nuit',
          body: 'La nuit, des agents planifiés trient les retours et les erreurs, et des explorateurs traquent failles de sécurité et gains de performance. Le matin, je décide.',
        },
        flags: {
          title: 'Franco-britannique',
          body: 'J’ai la double nationalité française et britannique, et deux langues maternelles, le français et l’anglais. Mon allemand : A2 (niveau scolaire).',
        },
        strategy: {
          title: 'Les jeux de stratégie',
          body: 'J’adore les jeux de stratégie : voir quelques tours à l’avance, puis s’adapter quand l’adversaire joue. Je conçois les miens sur GameHub.',
        },
      },
    },
    shorts: {
      eyebrow: '02 · Projet actuel',
      title: 'Des agents IA qui produisent et publient des vidéos courtes.',
      summary:
        'Les agents de Shorts Studio produisent chaque vidéo de bout en bout, de la recherche à la mise en ligne, et sa chaîne YouTube est monétisée.',
      stats: [
        { value: '40 M', label: 'de vues en 30 jours sur TikTok et YouTube' },
        { value: '3', label: 'fournisseurs d’IA orchestrés : Anthropic, OpenAI, Google' },
      ],
      pipeline: [
        'Recherche',
        'Script',
        'Voix',
        '3D',
        'Montage',
        'Rendu',
        'Contrôle',
        'Mise en ligne',
      ],
      pipelineLabel: 'Ce que font les agents pour chaque vidéo',
      built: [
        {
          title: 'Orchestration multi-modèles',
          body: 'Chaque étape tourne sur le modèle et le niveau de raisonnement les plus efficaces pour leur coût, entre Claude, GPT et Gemini.',
        },
        {
          title: 'Maîtrise des coûts',
          body: 'Shorts Studio estime chaque job, suit les coûts par vidéo et répartit le travail entre fournisseurs pour tirer le maximum de chaque abonnement.',
        },
        {
          title: 'Evals et relecture croisée',
          body: 'Des contrôles automatiques tournent sur chaque rendu, et des modèles de fournisseurs différents relisent le travail des autres.',
        },
        {
          title: 'Les retours deviennent des règles',
          body: 'Mes notes et mes refus sur les vidéos de Shorts Studio deviennent des règles pour la suite.',
        },
      ],
      watch: 'Voir sur',
    },
    experience: {
      eyebrow: '03 · Expérience',
      title: 'Cinq ans à construire des produits web et mobiles.',
      present: 'Actuel',
      fullTime: 'Temps plein',
      built: "Ce que j'ai construit",
      ai: "Comment j'ai utilisé l'IA",
      stack: 'Stack',
      visit: 'Voir',
      confidential: 'Travail client confidentiel : simples illustrations.',
      conceptArt: "Illustrations de l'app de planification financière",
      previous: 'Écran précédent',
      next: 'Écran suivant',
    },
    sideProjects: {
      eyebrow: '04 · Projets perso',
      title: 'Des projets open source que j’ai développés.',
      stars: (count) => `${count}+ étoiles`,
      source: 'Code source',
      open: 'Ouvrir',
      close: 'Fermer',
      archived: 'Archivé',
      desktopFrame: 'GameHub · ordinateur',
      phoneFrame: 'GameHub · téléphone',
      loadingGame: 'On ouvre GameHub…',
    },
    footer: {
      title: 'Tu montes une équipe qui travaille avec des agents IA ?',
      body: 'Je suis ouvert à des postes de Forward Deployed Engineer ou de développeur full-stack en Suisse.',
      email: 'Écris-moi',
      builtWith: 'Construit avec Next.js, React Three Fiber et Rapier.',
    },
    language: {
      name: 'FR',
      toggleLabel: 'Switch to English',
    },
    palette: {
      title: 'Rechercher sur le site',
      trigger: 'Rechercher',
      placeholder: 'Rechercher ou aller à…',
      close: 'Fermer',
      groups: {
        recent: 'Récents',
        navigate: 'Navigation',
        actions: 'Actions',
        experience: 'Expérience',
        sideProjects: 'Projets perso',
        links: 'Liens',
      },
      playground: 'Le bureau en haut de la page',
      cv: 'Télécharger le CV',
      copyEmail: 'Copier mon adresse email',
      copied: 'Copiée',
      emailMe: 'M’écrire un email',
      switchLanguage: 'Passer en anglais',
      source: (name) => `Code source de ${name}`,
      contribution: 'Contribution open source',
      results: (count) => (count === 1 ? '1 résultat' : `${count} résultats`),
      empty: (query) => `Aucun résultat pour « ${query} »`,
      emptyHint: 'Essaie « CV », « GitHub » ou « Pomi ».',
      keys: { navigate: 'naviguer', open: 'ouvrir', close: 'fermer' },
    },
  },
};
