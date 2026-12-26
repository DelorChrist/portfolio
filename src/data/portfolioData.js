export const profileMeta = {
  shortName: 'Delor Christ',
  fullName: 'Bagui Serge Médéric Delor Christ',
  phone: '+225 0757180205',
  phoneHref: 'tel:+2250757180205',
  whatsappHref: 'https://wa.me/2250757180205',
  email: 'Christdelor56@gmail.com',
  location: 'Abidjan, Adjamé',
  linkedin: 'https://www.linkedin.com/in/serge-delor-bagui-95649422a',
  github: 'https://github.com/DelorChrist',
  cvPath: './CV-Bagui-Serge.pdf',
};

export const portfolioContent = {
  fr: {
    nav: {
      home: 'Accueil',
      services: 'Services',
      about: 'À propos',
      projects: 'Projets',
      journey: 'Parcours',
      contact: 'Contact',
      cta: 'Me contacter',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    hero: {
      greeting: 'Bonjour !',
      headlineLine1: 'Développeur Full-Stack',
      headlineLine2: '& Solutions Data / IA',
      bio: "Je suis Bagui Serge Médéric Delor Christ. Je conçois et livre des applications web, mobiles et des solutions Data & IA performantes et adaptées à vos besoins.",
      ctaPrimary: 'Voir mes projets',
      ctaSecondary: 'Télécharger CV',
      tagTop: 'Full-Stack Dev',
      tagBottom: 'Data & IA',
      portraitAlt: 'Portrait de Delor Christ, Développeur Full-Stack',
    },
    marquee: [
      'Python & FastAPI',
      'Angular & TypeScript',
      'Node.js & Express',
      'PHP / Laravel',
      'Flutter Mobile',
      'PostgreSQL & Supabase',
      'Big Data & IA',
    ],
    services: {
      eyebrow: 'Services',
      title: 'Apporter une touche digitale à vos idées',
      viewAll: 'Voir mes projets',
      learnMore: 'Discuter du besoin',
      items: [
        {
          id: 'web',
          icon: 'code',
          title: 'Développement Web Full-Stack',
          description:
            "Conception et déploiement d'applications web complètes, rapides et sur mesure : de l'interface intuitive pensée pour vos utilisateurs jusqu'à une architecture fiable, sécurisée et prête à évoluer.",
        },
        {
          id: 'mobile',
          icon: 'smartphone',
          title: 'Applications Mobiles',
          description:
            "Création d'applications mobiles fluides et multiplateformes, conçues pour offrir une expérience utilisateur soignée, fonctionner efficacement sur le terrain et se connecter à vos outils métier.",
        },
        {
          id: 'data',
          icon: 'cpu',
          title: 'Data & Intelligence Artificielle',
          description:
            "Valorisation de vos données et intégration de fonctionnalités intelligentes pour automatiser vos processus, éclairer vos décisions et donner un vrai avantage concurrentiel à vos projets.",
        },
      ],
    },
    about: {
      eyebrow: 'À propos',
      titlePrefix: 'Le parcours derrière',
      titleHighlight: 'Delor Christ',
      paragraph:
        "Développeur Full-Stack basé à Abidjan, passionné par le génie logiciel, la Data et l'Intelligence Artificielle. En freelance comme en entreprise (Cryptonéo, Worldev), j'accompagne les clients de l'analyse du besoin jusqu'au déploiement et au suivi d'applications fiables. Rigoureux, curieux et autonome, je mets mes compétences au service de projets concrets et innovants.",
      portraitAlt: 'Delor Christ en réflexion, développeur Full-Stack à Abidjan',
      stats: [
        { value: '+10', label: 'Solutions livrées en freelance' },
        { value: 'M2', label: 'Big Data & IA (ESATIC)' },
        { value: '10+', label: 'Technologies maîtrisées' },
      ],
    },
    projects: {
      eyebrow: 'Réalisations',
      title: 'Projets conçus et livrés',
      subtitle:
        "Solutions web et mobiles développées sur mesure en freelance, de l'analyse des besoins clients jusqu'au déploiement en production.",
      viewGithub: 'Voir mon GitHub',
      filters: [
        { id: 'all', label: 'Tous' },
        { id: 'web', label: 'Web' },
        { id: 'mobile', label: 'Mobile' },
      ],
      items: [
        {
          id: 'stock-pro',
          name: 'Stock Pro',
          category: 'web',
          categoryLabel: 'Application Web & Gestion',
          status: 'Livré en freelance',
          image: './images/projects/stock-pro.jpg',
          imageAlt: 'Maquette Stock Pro - Solution de gestion commerciale et stock sur ordinateur et mobile',
          description:
            "Solution complète de gestion commerciale et de stocks (POS, caisse hors-ligne, commandes, analyses financières, chiffre d'affaires et multi-utilisateurs) conçue pour ordinateur et mobile.",
          stack: ['PHP', 'JavaScript', 'HTML/CSS', 'MySQL', 'PWA'],
          link: 'https://github.com/DelorChrist/stock-pro',
        },
        {
          id: 'resto-pro',
          name: 'Resto Pro',
          category: 'web',
          categoryLabel: 'Web & Mobile',
          status: 'Livré en freelance',
          image: './images/projects/resto-pro.jpg',
          imageAlt: 'Maquette Resto Pro - Solution de gestion de restaurant, point de vente et caisse',
          description:
            "Solution de gestion de restaurant responsive (ordinateur & mobile) : point de vente & caisse, tableau de bord, commandes, menus & plats, stocks boissons et suivi clients & crédits.",
          stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'MySQL'],
          link: 'https://github.com/DelorChrist/restaurant-manager',
        },
        {
          id: 'residence-cheliel',
          name: 'Résidence Cheliel',
          category: 'web',
          categoryLabel: 'Site Web Hôtel & Résidence',
          status: 'Livré en freelance',
          image: './images/projects/residence-cheliel.jpg',
          imageAlt: 'Maquette Résidence Cheliel - Site web hôtel et résidence à Yamoussoukro',
          description:
            "Site web vitrine et réservation en ligne pour la Résidence Cheliel à Yamoussoukro (Morofé) : présentation des chambres & suites, cadre, localisation et prise de contact directe.",
          stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL'],
          link: 'https://github.com/DelorChrist/residence-cheliel',
          liveUrl: 'https://residencescheliel.com',
        },
        {
          id: 'confidentiels',
          name: 'Projets Confidentiels Clients',
          category: 'mobile',
          categoryLabel: 'Web & Mobile (NDA)',
          status: 'En cours & livrés',
          description:
            "Plusieurs applications web et mobiles développées sous confidentialité pour des clients privés : conception d'interfaces, APIs Python/Node.js, déploiement et maintenance continue.",
          stack: ['Python', 'FastAPI', 'Angular', 'Supabase', 'Flutter'],
          link: 'https://github.com/DelorChrist',
        },
      ],
    },
    journey: {
      eyebrow: 'Parcours',
      title: 'Expériences & Formation',
      tabs: {
        experience: 'Expériences professionnelles',
        education: 'Formation & Certificats',
      },
      experiences: [
        {
          role: 'Développeur Full-Stack - Projets Freelance',
          company: 'Indépendant · Abidjan',
          period: 'En cours',
          highlights: [
            "Conception et développement de solutions web et mobiles sur mesure : Stock Pro, Resto Pro, Résidence Cheliel et projets confidentiels.",
            "Analyse des besoins clients, développement, déploiement et suivi des applications livrées.",
          ],
        },
        {
          role: 'Développeur Front-end (Stage)',
          company: 'Cryptonéo',
          period: '05/2024 - 08/2024',
          highlights: [
            "Développement des fonctionnalités d'une application en apportant les solutions techniques adaptées aux besoins clients.",
            "Optimisation du code existant pour améliorer les performances et la convivialité des applications web.",
          ],
        },
        {
          role: 'Développeur Front-end (Stage)',
          company: 'Worldev',
          period: '03/2023 - 06/2023',
          highlights: [
            "Développement et maintenance d'applications web avec Laravel.",
            "Conception d'interfaces, participation aux tests fonctionnels et collaboration avec l'équipe technique pour corriger les bugs et optimiser les performances.",
          ],
        },
      ],
      education: [
        {
          degree: 'Master 2 : Big Data Intelligence for Human Augmented Reality (BIHAR)',
          school: 'École Supérieure Africaine des TIC (ESATIC) - Abidjan, Treichville',
          period: '09/2026 - En cours',
        },
        {
          degree: 'Master 1 : Big Data Intelligence for Human Augmented Reality (BIHAR)',
          school: 'École Supérieure Africaine des TIC (ESATIC) - Abidjan, Treichville',
          period: '09/2025 - 06/2026',
        },
        {
          degree: "Licence 3 : Développeur d'Applications et Systèmes d'Information (DASI)",
          school: 'École Supérieure Africaine des TIC (ESATIC) - Abidjan, Treichville',
          period: '10/2023 - 03/2024',
        },
        {
          degree: "BTS : Informatique Développeur d'Applications (IDA)",
          school: 'Grand Groupe Elite Vision de Yopougon',
          period: '09/2022 - 06/2023',
        },
        {
          degree: 'Baccalauréat Série D',
          school: "Lycée Moderne 1 d'Adzopé",
          period: '2018 - 2019',
        },
      ],
      certificateLabel: 'Certification',
      certificateTitle: 'JavaScript Algorithms and Data Structures (Beta)',
      certificateIssuer: 'freeCodeCamp',
    },
    skills: {
      eyebrow: 'Compétences',
      title: 'Stack technique & qualités',
      groups: [
        {
          title: 'Frontend & Mobile',
          items: ['HTML/CSS', 'JavaScript', 'TypeScript', 'Angular', 'Flutter'],
        },
        {
          title: 'Backend & APIs',
          items: ['Python', 'FastAPI', 'Node.js', 'Express.js', 'PHP / Laravel'],
        },
        {
          title: 'Bases de données & Outils',
          items: ['PostgreSQL', 'MySQL', 'Supabase', 'Git / GitHub'],
        },
        {
          title: 'Soft Skills & Langues',
          items: ['Leadership', 'Apprentissage rapide', "Esprit d'équipe", 'Français (Courant)', 'Anglais (Moyen)'],
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Parlons de votre prochain projet',
      subtitle:
        "Disponible pour des missions freelance, un poste Full-Stack ou des projets Data & IA. Réponse rapide par email ou téléphone.",
      copyEmail: "Copier l'email",
      copiedEmail: 'Email copié',
      downloadCv: 'Télécharger le CV (PDF)',
      phoneLabel: 'Téléphone',
      emailLabel: 'Email',
      locationLabel: 'Localisation',
      form: {
        nameLabel: 'Votre nom',
        namePlaceholder: 'Votre nom complet',
        emailLabel: 'Votre email',
        emailPlaceholder: 'vous@exemple.com',
        messageLabel: 'Votre message',
        messagePlaceholder: 'Décrivez brièvement votre projet ou besoin...',
        submit: 'Envoyer le message',
        sending: 'Envoi en cours...',
        whatsapp: 'Me contacter sur WhatsApp',
        errorRequired: 'Veuillez renseigner votre nom, un email valide et votre message.',
        errorServer: "Impossible d'envoyer le message pour le moment. Vous pouvez me contacter directement sur WhatsApp ou par email.",
        sentNote: 'Merci ! Votre message a bien été enregistré, je vous répondrai rapidement.',
      },
    },
    footer: {
      tagline: 'Développeur Full-Stack & Solutions Data / IA basé à Abidjan, Côte d’Ivoire.',
      navTitle: 'Navigation',
      contactTitle: 'Contact direct',
      whatsappLabel: 'WhatsApp direct',
      cvLabel: 'Télécharger mon CV',
      rights: 'Tous droits réservés.',
      backToTop: 'Haut de page',
    },
  },

  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      about: 'About',
      projects: 'Projects',
      journey: 'Journey',
      contact: 'Contact',
      cta: 'Hire me',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      greeting: 'Hello There!',
      headlineLine1: 'Full-Stack Developer',
      headlineLine2: '& Data / AI Solutions',
      bio: "I'm Bagui Serge Médéric Delor Christ. I design and ship scalable web, mobile, and Data & AI solutions tailored to your needs.",
      ctaPrimary: 'View My Projects',
      ctaSecondary: 'Download CV',
      tagTop: 'Full-Stack Dev',
      tagBottom: 'Data & AI',
      portraitAlt: 'Portrait of Delor Christ, Full-Stack Developer',
    },
    marquee: [
      'Python & FastAPI',
      'Angular & TypeScript',
      'Node.js & Express',
      'PHP / Laravel',
      'Flutter Mobile',
      'PostgreSQL & Supabase',
      'Big Data & AI',
    ],
    services: {
      eyebrow: 'Services',
      title: 'Bringing a Digital Touch to Your Ideas',
      viewAll: 'View All Projects',
      learnMore: 'Discuss a project',
      items: [
        {
          id: 'web',
          icon: 'code',
          title: 'Full-Stack Web Development',
          description:
            'End-to-end design and delivery of fast, custom web applications - from intuitive user interfaces to reliable, secure, and scalable backend architectures.',
        },
        {
          id: 'mobile',
          icon: 'smartphone',
          title: 'Mobile App Development',
          description:
            'Smooth cross-platform mobile applications crafted for a great user experience, dependable everyday performance, and seamless integration with your business tools.',
        },
        {
          id: 'data',
          icon: 'cpu',
          title: 'Data & Artificial Intelligence',
          description:
            'Turning your data into actionable insights and integrating smart AI features to automate workflows, guide decisions, and give your products a real edge.',
        },
      ],
    },
    about: {
      eyebrow: 'About me',
      titlePrefix: 'The Story Behind',
      titleHighlight: 'Delor Christ',
      paragraph:
        'Full-Stack Developer based in Abidjan, passionate about software engineering, Data, and Artificial Intelligence. Through freelance deliveries and internships at Cryptonéo and Worldev, I guide projects from requirements analysis to production deployment and ongoing support. Rigorous, curious, and autonomous, I bring full-stack and AI skills to ambitious teams.',
      portraitAlt: 'Delor Christ, Full-Stack Developer based in Abidjan',
      stats: [
        { value: '+10', label: 'Freelance Apps Shipped' },
        { value: 'M2', label: 'Big Data & AI (ESATIC)' },
        { value: '10+', label: 'Core Technologies' },
      ],
    },
    projects: {
      eyebrow: 'Selected Work',
      title: 'Projects Built & Shipped',
      subtitle:
        'Custom web and mobile applications delivered as a freelance developer, from client discovery through production deployment.',
      viewGithub: 'Visit GitHub',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'web', label: 'Web' },
        { id: 'mobile', label: 'Mobile' },
      ],
      items: [
        {
          id: 'stock-pro',
          name: 'Stock Pro',
          category: 'web',
          categoryLabel: 'Web Management App',
          status: 'Shipped (Freelance)',
          image: './images/projects/stock-pro.jpg',
          imageAlt: 'Stock Pro mockup - Commercial & inventory management solution on desktop and mobile',
          description:
            'Responsive commercial & inventory management platform covering POS, offline cashier mode, orders, financial analytics, revenue tracking, and multi-user workflows on desktop and mobile.',
          stack: ['PHP', 'JavaScript', 'HTML/CSS', 'MySQL', 'PWA'],
          link: 'https://github.com/DelorChrist/stock-pro',
        },
        {
          id: 'resto-pro',
          name: 'Resto Pro',
          category: 'web',
          categoryLabel: 'Web & Mobile',
          status: 'Shipped (Freelance)',
          image: './images/projects/resto-pro.jpg',
          imageAlt: 'Resto Pro mockup - Restaurant management, POS and cashier system',
          description:
            'Responsive restaurant management solution (desktop & mobile) featuring POS & cashier, dashboard, order management, menus & dishes, beverage stock, and customer credits.',
          stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'MySQL'],
          link: 'https://github.com/DelorChrist/restaurant-manager',
        },
        {
          id: 'residence-cheliel',
          name: 'Résidence Cheliel',
          category: 'web',
          categoryLabel: 'Hotel & Residence Website',
          status: 'Shipped (Freelance)',
          image: './images/projects/residence-cheliel.jpg',
          imageAlt: 'Résidence Cheliel mockup - Hotel and residence website in Yamoussoukro',
          description:
            'Bespoke hotel & residence website for Résidence Cheliel in Yamoussoukro (Morofé), showcasing rooms & suites, online reservations, location, and direct client support.',
          stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL'],
          link: 'https://github.com/DelorChrist/residence-cheliel',
          liveUrl: 'https://residencescheliel.com',
        },
        {
          id: 'confidentiels',
          name: 'Confidential Client Projects',
          category: 'mobile',
          categoryLabel: 'Web & Mobile (NDA)',
          status: 'Ongoing & Shipped',
          description:
            'Multiple web and mobile applications delivered under NDA for private clients: UI engineering, Python/Node.js APIs, deployment, and maintenance.',
          stack: ['Python', 'FastAPI', 'Angular', 'Supabase', 'Flutter'],
          link: 'https://github.com/DelorChrist',
        },
      ],
    },
    journey: {
      eyebrow: 'Background',
      title: 'Experience & Education',
      tabs: {
        experience: 'Work Experience',
        education: 'Education & Certificates',
      },
      experiences: [
        {
          role: 'Full-Stack Developer - Freelance Projects',
          company: 'Independent · Abidjan',
          period: 'Present',
          highlights: [
            'Designed and developed custom web and mobile solutions: Stock Pro, Resto Pro, Résidence Cheliel, and confidential client applications.',
            'Handled client requirements analysis, engineering, deployment, and post-launch follow-up.',
          ],
        },
        {
          role: 'Front-end Developer (Internship)',
          company: 'Cryptonéo',
          period: '05/2024 - 08/2024',
          highlights: [
            'Built new application features delivering technical solutions aligned with client requirements.',
            'Optimized existing frontend code to improve web application performance and usability.',
          ],
        },
        {
          role: 'Front-end Developer (Internship)',
          company: 'Worldev',
          period: '03/2023 - 06/2023',
          highlights: [
            'Developed and maintained web applications using Laravel.',
            'Designed interfaces, participated in feature testing, and collaborated with the engineering team to fix bugs and improve performance.',
          ],
        },
      ],
      education: [
        {
          degree: 'Master 2: Big Data Intelligence for Human Augmented Reality (BIHAR)',
          school: 'École Supérieure Africaine des TIC (ESATIC) - Abidjan, Treichville',
          period: '09/2026 - Present',
        },
        {
          degree: 'Master 1: Big Data Intelligence for Human Augmented Reality (BIHAR)',
          school: 'École Supérieure Africaine des TIC (ESATIC) - Abidjan, Treichville',
          period: '09/2025 - 06/2026',
        },
        {
          degree: "Bachelor's (Licence 3): Application Development & Information Systems (DASI)",
          school: 'École Supérieure Africaine des TIC (ESATIC) - Abidjan, Treichville',
          period: '10/2023 - 03/2024',
        },
        {
          degree: 'BTS: Software Application Development (IDA)',
          school: 'Grand Groupe Elite Vision de Yopougon',
          period: '09/2022 - 06/2023',
        },
        {
          degree: 'Scientific Baccalaureate (Série D)',
          school: "Lycée Moderne 1 d'Adzopé",
          period: '2018 - 2019',
        },
      ],
      certificateLabel: 'Certification',
      certificateTitle: 'JavaScript Algorithms and Data Structures (Beta)',
      certificateIssuer: 'freeCodeCamp',
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Technical Stack & Strengths',
      groups: [
        {
          title: 'Frontend & Mobile',
          items: ['HTML/CSS', 'JavaScript', 'TypeScript', 'Angular', 'Flutter'],
        },
        {
          title: 'Backend & APIs',
          items: ['Python', 'FastAPI', 'Node.js', 'Express.js', 'PHP / Laravel'],
        },
        {
          title: 'Databases & Tools',
          items: ['PostgreSQL', 'MySQL', 'Supabase', 'Git / GitHub'],
        },
        {
          title: 'Soft Skills & Languages',
          items: ['Leadership', 'Fast Learner', 'Team Spirit', 'French (Fluent)', 'English (Intermediate)'],
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's Build Your Next Project",
      subtitle:
        'Available for freelance engagements, Full-Stack engineering roles, and Data / AI projects. Quick response by email or phone.',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied',
      downloadCv: 'Download CV (PDF)',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      locationLabel: 'Location',
      form: {
        nameLabel: 'Your Name',
        namePlaceholder: 'Your full name',
        emailLabel: 'Your Email',
        emailPlaceholder: 'you@example.com',
        messageLabel: 'Your Message',
        messagePlaceholder: 'Briefly describe your project or opportunity...',
        submit: 'Send Message',
        sending: 'Sending...',
        whatsapp: 'Contact me on WhatsApp',
        errorRequired: 'Please enter your name, a valid email address, and your message.',
        errorServer: 'Unable to send your message right now. Please reach out directly via WhatsApp or email.',
        sentNote: 'Thank you! Your message has been received and I will get back to you shortly.',
      },
    },
    footer: {
      tagline: 'Full-Stack & Data / AI Developer based in Abidjan, Ivory Coast.',
      navTitle: 'Navigation',
      contactTitle: 'Direct Contact',
      whatsappLabel: 'Chat on WhatsApp',
      cvLabel: 'Download my CV',
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
    },
  },
};
