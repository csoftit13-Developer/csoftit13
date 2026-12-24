import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function runSeed() {
  // 1. Website Settings
  await prisma.websiteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      siteTitle: "CSoft IT Solutions | Balwant Kaur Sundarani — Digital Solutions & Software Engineering",
      brandName: "CSoft IT Solutions",
      taglinePrimary: "Turning Ideas into Digital Solutions.",
      taglineSecondary: "Design. Develop. Manage. Grow.",
      siteDescription:
        "CSoft IT Solutions is the personal technology brand of Balwant Kaur Sundarani — providing web development, software engineering, database solutions, AI integration, LMS platforms, and website management services.",
      logoUrl: "/assets/logos/logo-primary-horizontal.svg",
      logoCompactUrl: "/assets/logos/logo-compact.svg",
      logoIconUrl: "/assets/logos/logo-icon-only.svg",
      faviconUrl: "/favicon.ico",
      ogImageUrl: "/assets/social/og-image.png",
      contactEmail: "balwantkaur.sundarani@gsfcuniversity.ac.in",
      linkedinUrl: "https://www.linkedin.com/in/balwantkaursundarani/",
      footerDescription:
        "Personal technology and digital solutions brand of Balwant Kaur Sundarani — building practical, scalable web applications, software systems, databases, AI integrations, and managed digital platforms.",
      copyrightText: `© ${new Date().getFullYear()} CSoft IT Solutions — Balwant Kaur Sundarani. All rights reserved.`,
      privacyPolicyText:
        "CSoft IT Solutions respects your privacy. Information submitted via the contact form (name, email, phone number, subject, service selection, and message) is used solely to respond to your enquiry and provide requested technology consultation. Data is stored securely in the application database and is never sold or shared with third-party marketers.",
      termsText:
        "All custom branding assets, written technical case studies, and website content on CSoft IT Solutions are the intellectual property of Balwant Kaur Sundarani unless explicitly attributed to respective institutions or clients (such as GSFC University for LearningPlex). Official external links are provided for informational reference.",
      activeTheme: "light",
    },
  });

  // 2. Homepage Content
  await prisma.homepageContent.upsert({
    where: { id: "default" },
    update: {
      portfolioSectionSubtitle:
        "A focused collection of institutional LMS initiatives, custom academic & executive portfolio websites, and digital workflow systems.",
    },
    create: {
      id: "default",
      heroHeadline: "Turning Ideas into Digital Solutions.",
      heroSubheadline:
        "I'm Balwant Kaur Sundarani — a software developer and technology professional specializing in web applications, software systems, database solutions, AI integration and digital transformation.",
      heroSupportingText:
        "Building scalable, practical and user-focused digital solutions that help organizations simplify processes, improve efficiency and grow through technology.",
      heroPrimaryCtaLabel: "Explore My Work",
      heroPrimaryCtaUrl: "/portfolio",
      heroSecondaryCtaLabel: "Get in Touch",
      heroSecondaryCtaUrl: "/contact",
      heroTertiaryCtaLabel: "View LinkedIn",
      heroTertiaryCtaUrl: "https://www.linkedin.com/in/balwantkaursundarani/",
      heroImageUrl: "/assets/illustrations/hero-digital-architecture.svg",
      introTitle: "Engineering Reliable Software & Practical Digital Systems",
      introBody:
        "With over 6 years of hands-on experience across web engineering, enterprise .NET and PHP platforms, database architecture, Moodle LMS implementation, and AI-enabled automation, CSoft IT Solutions delivers dependable technology grounded in clean design and measurable utility.",
      servicesSectionTitle: "Digital Solutions & Engineering Services",
      servicesSectionSubtitle:
        "End-to-end software development, database engineering, AI workflows, and ongoing website management tailored to real organizational needs.",
      featuredSectionTitle: "Featured Project — LearningPlex LMS",
      featuredSectionSubtitle:
        "Moodle-based Learning Management System implemented for GSFC University to power digital learning and academic course delivery.",
      portfolioSectionTitle: "Selected Portfolio Projects",
      portfolioSectionSubtitle:
        "A focused collection of institutional LMS initiatives, custom academic & executive portfolio websites, and digital workflow systems.",
      experienceSectionTitle: "Professional Experience",
      skillsSectionTitle: "Technical Expertise & Stack",
      recognitionSectionTitle: "Recognition & Academic Credentials",
      websiteMgmtTitle: "Dedicated Website Management & Technical Support",
      websiteMgmtSubtitle:
        "Reliable ongoing website updates, database maintenance, backups, security hardening, and technical administration for institutions and growing organizations.",
      contactCtaTitle: "Ready to Build or Improve Your Digital Platform?",
      contactCtaSubtitle:
        "Connect directly to discuss web applications, enterprise software integration, LMS platforms, AI automation, or ongoing website management.",
      contactCtaButtonLabel: "Start a Conversation",
      sectionConfig: [
        { key: "hero", label: "Hero Section", visible: true, order: 1 },
        { key: "intro", label: "Professional Introduction", visible: true, order: 2 },
        { key: "services", label: "Services Overview", visible: true, order: 3 },
        { key: "featured", label: "Featured Project — LearningPlex", visible: true, order: 4 },
        { key: "portfolio", label: "Selected Portfolio Projects", visible: true, order: 5 },
        { key: "techStack", label: "Technology Stack", visible: true, order: 6 },
        { key: "experience", label: "Professional Experience", visible: true, order: 7 },
        { key: "skills", label: "Skills Overview", visible: true, order: 8 },
        { key: "recognition", label: "Recognition & Certificates", visible: true, order: 9 },
        { key: "websiteMgmt", label: "Website Management Services", visible: true, order: 10 },
        { key: "contactCta", label: "Contact CTA", visible: true, order: 11 },
      ],
    },
  });

  // 3. About Content
  await prisma.aboutContent.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      title: "About Balwant Kaur Sundarani",
      subtitle:
        "System Analyst cum Developer | Senior Software Developer | Web & Digital Solutions Developer",
      summary:
        "Software development professional with over 6 years of experience in web development, software engineering, application development, database management, technical support, system implementation and digital solutions.",
      biography:
        "Balwant Kaur Sundarani leads CSoft IT Solutions as a dedicated personal technology brand built on engineering precision, dependability, and practical problem solving. Across academic, enterprise, and consultancy environments, she has delivered web applications, backend systems, REST APIs, database solutions, software integrations, and AI-powered applications.\n\nHer technical foundation spans PHP, ASP.NET, ASP.NET Core MVC, C#, Microsoft SQL Server, MySQL, Oracle, mobile technologies including Android, Xamarin, and Flutter, as well as modern full-stack web engineering.",
      technicalJourney:
        "Beginning her career in 2016 as an Android Developer and advancing through PHP development, technical training, .NET enterprise application engineering, and Senior .NET development, she expanded into full-lifecycle systems analysis and institutional digital transformation. Today, she bridges software architecture, database administration, LMS implementation, deployment coordination, and modern AI workflow integration.",
      developmentPhilosophy:
        "Technology should simplify operations rather than complicate them. Every application should combine clean, maintainable backend engineering with intuitive, responsive user interfaces, strict data security, and dependable long-term maintainability.",
      problemSolvingApproach:
        "Start by deeply understanding organizational workflows and user pain points, design structured relational data models and clear API boundaries, implement cleanly in iterative stages, and support deployments with thorough testing, documentation, and user guidance.",
      currentRoleTitle: "System Analyst cum Developer — ITeS",
      currentRoleOrg: "GSFC University",
      currentRoleSummary:
        "Focused on software development, system analysis, digital systems, LMS implementation and configuration (including LearningPlex), database management, technical coordination, user support, and institutional technology solutions.",
      profileImageUrl: "/assets/logos/logo-social-square.svg",
      highlights: [
        "6+ years of professional software & web development experience",
        "Full-stack proficiency across ASP.NET Core MVC, C#, PHP, and modern web",
        "Relational database design & administration (SQL Server, MySQL, Oracle, PostgreSQL)",
        "Moodle LMS implementation & technical coordination at GSFC University",
        "AI integration, OpenAI API workflows & CRM automation",
        "End-to-end deployment, troubleshooting, security & technical user support",
      ],
    },
  });

  // 4. Website Management Content
  await prisma.websiteManagementContent.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      heroTitle: "Website Management & Ongoing Technical Care",
      heroSubtitle:
        "Dependable website administration, content updates, database maintenance, backups, security hardening, and technical troubleshooting for universities, institutions, and growing organizations.",
      overviewTitle: "Keep Your Digital Presence Reliable, Secure, and Up to Date",
      overviewBody:
        "Launching a website or web application is only the first step. Without disciplined maintenance, backups, performance tuning, and security updates, even well-built platforms degrade over time. CSoft IT Solutions provides structured website management so your organization can focus on its core mission while your web systems stay clean, fast, and dependable.",
      processSteps: [
        {
          title: "1. Technical Audit & Baseline",
          description:
            "Review hosting environment, CMS/framework versions, database health, SSL configuration, forms, and backup status.",
        },
        {
          title: "2. Scheduled Updates & Hardening",
          description:
            "Apply platform, dependency, and security updates safely with pre-update backups and verification checks.",
        },
        {
          title: "3. Content & Form Administration",
          description:
            "Publish approved content changes, manage media assets, verify contact forms, and keep navigation accurate.",
        },
        {
          title: "4. Monitoring & Optimization",
          description:
            "Track uptime, page speed, database cleanliness, and technical SEO fundamentals for consistent reliability.",
        },
      ],
      supportFeatures: [
        "Website updates & content publishing",
        "CMS management & structure updates",
        "Website maintenance & bug resolution",
        "Technical troubleshooting & root-cause fixes",
        "Security updates & vulnerability checks",
        "Scheduled website & database backups",
        "Database optimization & integrity checks",
        "Website performance optimization",
        "Hosting coordination & server support",
        "Deployment assistance & release checks",
        "Website migration assistance",
        "Website monitoring & health checks",
        "SEO technical assistance (metadata, sitemaps, canonicals)",
        "Form management & spam protection",
        "Iterative UI/UX & layout improvements",
      ],
      maintenanceWorkflow: [
        {
          phase: "Intake & Verification",
          detail: "Log requested updates or technical issues and confirm scope with the website owner.",
        },
        {
          phase: "Backup & Staging Check",
          detail: "Ensure a verified restore point before applying structural, plugin, or database changes.",
        },
        {
          phase: "Implementation & QA",
          detail: "Apply updates, validate responsive layout across devices, and verify forms and links.",
        },
        {
          phase: "Summary & Reporting",
          detail: "Document completed updates, backups, and any recommended follow-up improvements.",
        },
      ],
      faqs: [
        {
          question: "Who is this Website Management service designed for?",
          answer:
            "It is tailored for universities, academic departments, organizations, businesses, and website owners who need dependable technical stewardship without hiring a full-time in-house web team.",
        },
        {
          question: "Can you manage custom PHP, .NET, WordPress/Moodle, or modern React/Next.js websites?",
          answer:
            "Yes. Experience covers custom PHP and ASP.NET applications, Moodle LMS platforms, relational databases (SQL Server, MySQL, PostgreSQL), and modern React/Next.js stacks.",
        },
        {
          question: "How are support response expectations handled?",
          answer:
            "Support schedules, maintenance cadences, and response windows are agreed transparently in writing based on your organization's specific requirements.",
        },
      ],
      ctaTitle: "Need Reliable Website Administration?",
      ctaSubtitle:
        "Share your website stack and ongoing support goals to discuss a practical maintenance arrangement.",
    },
  });

  // 5. Navigation Items
  const navCount = await prisma.navigationItem.count();
  if (navCount === 0) {
    const headerNav = [
      { label: "Home", href: "/", sortOrder: 1 },
      { label: "About", href: "/about", sortOrder: 2 },
      { label: "Services", href: "/services", sortOrder: 3 },
      { label: "Portfolio", href: "/portfolio", sortOrder: 4 },
      { label: "Projects", href: "/projects/learningplex", sortOrder: 5 },
      { label: "Experience", href: "/experience", sortOrder: 6 },
      { label: "Skills", href: "/skills", sortOrder: 7 },
      { label: "Education", href: "/education", sortOrder: 8 },
      { label: "Recognition", href: "/recognition", sortOrder: 9 },
      { label: "Contact", href: "/contact", sortOrder: 10 },
    ];
    for (const item of headerNav) {
      await prisma.navigationItem.create({
        data: { ...item, location: "header", isExternal: false, isPublished: true },
      });
    }
    const footerNav = [
      { label: "Home", href: "/", sortOrder: 1 },
      { label: "About", href: "/about", sortOrder: 2 },
      { label: "Services", href: "/services", sortOrder: 3 },
      { label: "Portfolio", href: "/portfolio", sortOrder: 4 },
      { label: "LearningPlex Case Study", href: "/projects/learningplex", sortOrder: 5 },
      { label: "Website Management", href: "/website-management", sortOrder: 6 },
      { label: "Privacy Policy", href: "/privacy-policy", sortOrder: 7 },
      { label: "Terms", href: "/terms", sortOrder: 8 },
    ];
    for (const item of footerNav) {
      await prisma.navigationItem.create({
        data: { ...item, location: "footer", isExternal: false, isPublished: true },
      });
    }
  }

  // 6. Social Links
  const socialCount = await prisma.socialLink.count();
  if (socialCount === 0) {
    await prisma.socialLink.createMany({
      data: [
        {
          platform: "LinkedIn",
          label: "LinkedIn Profile",
          url: "https://www.linkedin.com/in/balwantkaursundarani/",
          iconName: "Linkedin",
          isPublished: true,
          sortOrder: 1,
        },
        {
          platform: "Email",
          label: "Email Balwant Kaur Sundarani",
          url: "mailto:balwantkaur.sundarani@gsfcuniversity.ac.in",
          iconName: "Mail",
          isPublished: true,
          sortOrder: 2,
        },
      ],
    });
  }

  // 7. 12 Services
  const servicesData = [
    {
      slug: "web-development",
      title: "Web Development & Portfolio Websites",
      shortDescription:
        "Custom, responsive websites, academic & executive portfolio platforms (with CMS), and full-stack web applications.",
      fullDescription:
        "Design and development of custom business websites, professional portfolios, institutional portals, and interactive web applications. Includes website redesigns, clean semantic HTML/CSS, responsive mobile-first layouts, and front-end/back-end performance optimization.",
      iconName: "Globe",
      illustrationUrl: "/assets/illustrations/web-development.svg",
      benefits: [
        "Custom websites tailored to your brand and goals",
        "Responsive layouts across desktop, tablet, and mobile",
        "Business websites, portfolio websites & web applications",
        "Website redesign and technical performance optimization",
      ],
      technologies: ["Next.js", "React", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"],
      isFeatured: true,
      sortOrder: 1,
    },
    {
      slug: "php-development",
      title: "PHP Development",
      shortDescription:
        "Dependable Core PHP web applications, backend systems, and custom database-driven web solutions.",
      fullDescription:
        "Structured Core PHP development for web applications, institutional portals, news and publishing systems, and custom backend modules with secure MySQL/PostgreSQL database integration.",
      iconName: "Code2",
      illustrationUrl: "/assets/illustrations/software-development.svg",
      benefits: [
        "Core PHP application architecture and maintenance",
        "PHP backend systems and administrative workflows",
        "Secure relational database integration",
        "Custom web solutions built for clarity and speed",
      ],
      technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "REST APIs"],
      isFeatured: false,
      sortOrder: 2,
    },
    {
      slug: "aspnet-dotnet-development",
      title: "ASP.NET and .NET Development",
      shortDescription:
        "Enterprise-grade ASP.NET, ASP.NET Core MVC, C#, and Web API applications built with clean architecture.",
      fullDescription:
        "Full-lifecycle .NET engineering using C#, ASP.NET, ASP.NET MVC, ASP.NET Core MVC, ADO.NET, and Web API for scalable enterprise web systems, three-tier architectures, and organizational applications.",
      iconName: "Layers",
      illustrationUrl: "/assets/illustrations/software-development.svg",
      benefits: [
        "ASP.NET, ASP.NET MVC & ASP.NET Core MVC applications",
        "Clean C# backend development and Web APIs",
        "Three-tier enterprise application architecture",
        "Integration with SQL Server and ERP systems",
      ],
      technologies: ["C#", "ASP.NET Core MVC", "ASP.NET MVC", ".NET Framework", "ADO.NET", "Web API", "SQL Server"],
      isFeatured: true,
      sortOrder: 3,
    },
    {
      slug: "api-development-integration",
      title: "API Development and Integration",
      shortDescription:
        "Secure REST APIs, Web Services, and third-party application integrations connecting your digital ecosystem.",
      fullDescription:
        "Design and implementation of RESTful APIs, Web Services, and middleware connectors that unify web portals, mobile apps, CRM tools, and external cloud services safely and reliably.",
      iconName: "Network",
      illustrationUrl: "/assets/illustrations/api-integration.svg",
      benefits: [
        "Well-structured REST APIs and Web Services",
        "Third-party API integration with clean error handling",
        "Backend integration for web and mobile clients",
        "API-driven application workflows",
      ],
      technologies: ["REST APIs", "Web API", "Web Services", "JSON", "OpenAI API", "C#", "PHP"],
      isFeatured: false,
      sortOrder: 4,
    },
    {
      slug: "database-solutions",
      title: "Database Solutions",
      shortDescription:
        "Relational database design, optimization, backup/restore strategy, and integration across SQL Server, MySQL, Oracle & PostgreSQL.",
      fullDescription:
        "Comprehensive database engineering covering schema normalization, query optimization, stored procedures, reporting integration, reliable backup and restore procedures, and ongoing database health management.",
      iconName: "Database",
      illustrationUrl: "/assets/illustrations/database-systems.svg",
      benefits: [
        "Normalized schema design for SQL Server, MySQL, Oracle & PostgreSQL",
        "Query tuning and database performance optimization",
        "Structured database backup and restore workflows",
        "Seamless integration with web, mobile, and reporting tools",
      ],
      technologies: ["Microsoft SQL Server", "MySQL", "Oracle", "PostgreSQL", "Prisma", "Crystal Reports"],
      isFeatured: true,
      sortOrder: 5,
    },
    {
      slug: "ai-and-automation",
      title: "AI and Automation",
      shortDescription:
        "Practical AI integration, OpenAI API assistants, CRM automation, and intelligent business workflows.",
      fullDescription:
        "Embed modern AI capabilities responsibly into existing websites and business software—including OpenAI API integrations, AI chatbots, intelligent assistants, CRM automation, and automated messaging workflows.",
      iconName: "Sparkles",
      illustrationUrl: "/assets/illustrations/ai-integration.svg",
      benefits: [
        "OpenAI API integration tailored to your workflows",
        "AI chatbots and context-aware digital assistants",
        "CRM automation and lead-routing workflows",
        "Intelligent messaging and process automation",
      ],
      technologies: ["OpenAI API", "AI Assistants", "CRM Automation", "REST APIs", "Workflow Automation"],
      isFeatured: true,
      sortOrder: 6,
    },
    {
      slug: "mobile-application-development",
      title: "Mobile Application Development",
      shortDescription:
        "Android, Flutter, and cross-platform Xamarin mobile applications integrated with secure backend APIs.",
      fullDescription:
        "Development and integration of native Android apps and cross-platform mobile applications using Flutter (Dart) and Xamarin, backed by reliable REST APIs and cloud/database synchronization.",
      iconName: "Smartphone",
      illustrationUrl: "/assets/illustrations/mobile-development.svg",
      benefits: [
        "Native Android application development",
        "Cross-platform mobile apps with Flutter & Dart or Xamarin",
        "Seamless API and database synchronization",
        "Clean mobile UI designed for everyday usability",
      ],
      technologies: ["Android", "Flutter", "Dart", "Xamarin", "PhoneGap", "REST APIs"],
      isFeatured: false,
      sortOrder: 7,
    },
    {
      slug: "lms-and-moodle-solutions",
      title: "LMS and Moodle Solutions",
      shortDescription:
        "Moodle implementation, configuration, customization, academic digital systems, and ongoing LMS support.",
      fullDescription:
        "Hands-on experience implementing and coordinating Moodle-based Learning Management Systems for academic delivery—including configuration, theme and module setup, technical coordination, and user support.",
      iconName: "GraduationCap",
      illustrationUrl: "/assets/illustrations/lms-platforms.svg",
      benefits: [
        "Moodle implementation and structured configuration",
        "Academic digital learning platform management",
        "LMS customization and integration guidance",
        "Technical coordination and faculty/student support",
      ],
      technologies: ["Moodle", "PHP", "MySQL", "LMS Administration", "Web Systems"],
      isFeatured: true,
      sortOrder: 8,
    },
    {
      slug: "website-management-maintenance",
      title: "Website Management and Maintenance",
      shortDescription:
        "Complete ongoing website administration, updates, security hardening, backups, monitoring, and support.",
      fullDescription:
        "Dedicated care for organizational and business websites—handling regular content updates, technical troubleshooting, security patches, database maintenance, backup management, performance tuning, and hosting coordination.",
      iconName: "ShieldCheck",
      illustrationUrl: "/assets/illustrations/website-management.svg",
      benefits: [
        "Routine website administration and content updates",
        "Security hardening, backups, and database maintenance",
        "Performance optimization and uptime monitoring",
        "Hosting coordination and migration assistance",
      ],
      technologies: ["CMS Administration", "Database Backups", "Security Hardening", "Performance Tuning"],
      isFeatured: true,
      sortOrder: 9,
    },
    {
      slug: "ui-ux-website-redesign",
      title: "UI/UX and Website Redesign",
      shortDescription:
        "Transform outdated sites into clean, modern, mobile-friendly digital experiences with clear navigation.",
      fullDescription:
        "Thoughtful UI/UX modernization that upgrades visual hierarchy, readability, accessibility contrast, mobile responsiveness, and user journeys without losing existing content equity.",
      iconName: "Layout",
      illustrationUrl: "/assets/illustrations/web-development.svg",
      benefits: [
        "Clean, modern visual design and typography",
        "Responsive multi-device layout restructuring",
        "Clearer user journeys and conversion paths",
        "Accessible contrast and readable page structure",
      ],
      technologies: ["UI/UX Design", "Responsive Grid", "Tailwind CSS", "Bootstrap", "Semantic HTML"],
      isFeatured: false,
      sortOrder: 10,
    },
    {
      slug: "hosting-and-deployment",
      title: "Hosting and Deployment",
      shortDescription:
        "Smooth website deployment, server configuration support, domain setup, SSL, and release troubleshooting.",
      fullDescription:
        "Technical assistance from local build to live HTTPS production—covering hosting setup, domain DNS guidance, server configuration support, database migrations, and deployment troubleshooting.",
      iconName: "Server",
      illustrationUrl: "/assets/illustrations/cloud-hosting.svg",
      benefits: [
        "Production website and application deployment",
        "Hosting and server configuration support",
        "Domain, DNS, and HTTPS/SSL setup guidance",
        "Deployment troubleshooting and environment verification",
      ],
      technologies: ["Linux/Windows Hosting", "IIS", "Nginx", "PostgreSQL/MySQL", "SSL/HTTPS"],
      isFeatured: false,
      sortOrder: 11,
    },
    {
      slug: "digital-solutions-consulting",
      title: "Digital Solutions and Consulting",
      shortDescription:
        "Practical IT consulting, system analysis, process automation, and custom digital transformation roadmaps.",
      fullDescription:
        "Advisory and systems-analysis support helping institutions and organizations evaluate software options, streamline manual workflows, plan custom builds, and coordinate implementation cleanly.",
      iconName: "Compass",
      illustrationUrl: "/assets/illustrations/automation.svg",
      benefits: [
        "System analysis and software architecture guidance",
        "Practical digital transformation planning",
        "Process automation and tool selection",
        "Technical coordination and implementation support",
      ],
      technologies: ["System Analysis", "Process Automation", "ERP Integration", "Software Architecture"],
      isFeatured: false,
      sortOrder: 12,
    },
  ];

  for (const svc of servicesData) {
    await prisma.service.upsert({
      where: { slug: svc.slug },
      update: svc.slug === "web-development" ? { title: svc.title, shortDescription: svc.shortDescription } : {},
      create: { ...svc, isPublished: true },
    });
  }

  // 8. Portfolio Categories
  const categoryNames = [
    "LMS",
    "Web Development",
    "PHP Development",
    ".NET Development",
    "Mobile Development",
    "AI & Automation",
    "Database Solutions",
    "Enterprise Applications",
    "Website Management",
  ];
  const categoryMap: Record<string, string> = {};
  for (let i = 0; i < categoryNames.length; i++) {
    const name = categoryNames[i];
    const slug = name
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const cat = await prisma.projectCategory.upsert({
      where: { slug },
      update: {},
      create: { name, slug, sortOrder: i + 1 },
    });
    categoryMap[name] = cat.id;
  }

  // 9. Initial Portfolio Projects
  await prisma.project.upsert({
    where: { slug: "learningplex" },
    update: {},
    create: {
      slug: "learningplex",
      title: "LearningPlex — GSFC University Learning Management System",
      shortDescription:
        "Moodle-based Learning Management System implemented for GSFC University to support digital learning, academic course delivery, and online educational resources.",
      fullDescription:
        "LearningPlex is the Moodle-based Learning Management System implemented for GSFC University to support digital learning, academic course delivery, online learning resources, and educational activities.",
      overview:
        "LearningPlex serves as GSFC University's dedicated Moodle-based Learning Management System, providing faculty and students with a structured online environment for course materials, academic resources, and digital learning engagement.",
      purpose:
        "Enable structured, accessible online academic delivery and digital learning workflows across GSFC University's educational programs.",
      academicContext:
        "Developed and launched within GSFC University's institutional academic technology ecosystem to strengthen digital learning continuity, organized course access, and faculty-student academic collaboration.",
      implementationOverview:
        "Implemented on the Moodle LMS platform with structured configuration, academic course organization, reliable backend database management, technical coordination, and institutional launch readiness culminating in the official launch on September 3, 2026.",
      roleAndContribution:
        "Serving as System Analyst cum Developer — ITeS at GSFC University, contributed to Moodle implementation, system configuration, technical coordination, ongoing support, and guidance and coordination of the student development team.",
      timelineLabel: "Launched September 3, 2026",
      launchDate: "September 3, 2026",
      status: "Live",
      isFeatured: true,
      isPublished: true,
      officialPageUrl: "https://www.gsfcuniversity.ac.in/learningplex",
      liveUrl: "https://learningplex.gsfcuniversity.in/",
      coverImageUrl: "/assets/projects/learningplex-showcase.svg",
      technologies: ["Moodle LMS", "PHP", "MySQL", "Web Systems", "LMS Configuration", "Technical Coordination"],
      sortOrder: 1,
      categoryId: categoryMap["LMS"],
      images: {
        create: [
          {
            imageUrl: "/assets/projects/learningplex-showcase.svg",
            caption: "Illustrative desktop & mobile LMS showcase (official screenshots can be uploaded via CMS)",
            altText: "LearningPlex GSFC University LMS illustrative desktop and mobile preview",
            sortOrder: 1,
          },
        ],
      },
    },
  });

  await prisma.project.upsert({
    where: { slug: "shabd-power" },
    update: {},
    create: {
      slug: "shabd-power",
      title: "Shabd Power",
      shortDescription:
        "Online news website designed for structured digital news publishing, category organization, and responsive readership.",
      fullDescription:
        "Shabd Power is an online news website project structured to deliver organized news articles, category browsing, and clean editorial publishing across desktop and mobile devices.",
      overview:
        "A dedicated online news publishing platform built for readable article presentation, structured category management, and reliable web delivery.",
      purpose:
        "Provide an accessible, well-organized online news portal for digital publishing and reader engagement.",
      status: "Completed",
      isFeatured: false,
      isPublished: true,
      officialPageUrl: "",
      liveUrl: "",
      coverImageUrl: "/assets/projects/shabd-power-placeholder.svg",
      technologies: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "Responsive Web"],
      sortOrder: 2,
      categoryId: categoryMap["Web Development"],
    },
  });

  await prisma.project.upsert({
    where: { slug: "document-management-system" },
    update: {},
    create: {
      slug: "document-management-system",
      title: "Document Management System",
      shortDescription:
        "Document management and digital workflow solution designed to organize records, streamline retrieval, and support structured approvals.",
      fullDescription:
        "A Document Management System and digital workflow solution focused on structured document storage, metadata indexing, role-aware access, and streamlined organizational document workflows.",
      overview:
        "Digital document management and workflow platform created to replace fragmented file handling with searchable, organized records.",
      purpose:
        "Improve document traceability, structured categorization, and digital workflow efficiency.",
      status: "Completed",
      isFeatured: false,
      isPublished: true,
      officialPageUrl: "",
      liveUrl: "",
      coverImageUrl: "/assets/projects/document-management-placeholder.svg",
      technologies: [".NET", "C#", "SQL Server", "Web Application", "Workflow Automation"],
      sortOrder: 3,
      categoryId: categoryMap["Enterprise Applications"],
    },
  });

  await prisma.project.upsert({
    where: { slug: "prof-anjali-diwan-academic-portfolio" },
    update: {
      liveUrl: "https://anjali-diwan-portfolio.vercel.app",
      officialPageUrl: "https://gsfcu.gsfcuniversity.ac.in/DCSIT/Pages/FacultyProfile.aspx?id=129",
      status: "Live",
      isPublished: true,
    },
    create: {
      slug: "prof-anjali-diwan-academic-portfolio",
      title: "Prof. (Dr.) Anjali Diwan — Academic & Research Portfolio + CMS",
      shortDescription:
        "Full-stack academic, research, patents, and IEEE leadership portfolio with a dedicated Master Admin CMS built by CSoft IT Solutions.",
      fullDescription:
        "A complete, strict light-theme academic and research portfolio platform engineered by CSoft IT Solutions for Prof. (Dr.) Anjali Diwan (Dean & Professor, SoICT, GSFC University). Features searchable SCI/Scopus publications, granted patents, IEEE governance timeline, honors & awards, contact enquiry management, and a PostgreSQL-backed Master Admin CMS.",
      overview:
        "Designed and developed to showcase 22+ years of academic leadership, 19 patents, 76+ research publications, and IEEE governance in a fast, authoritative, Dean-level Royal Indigo & Academic Gold light theme.",
      purpose:
        "Demonstrate CSoft IT Solutions' capability to design, build, manage, and host custom personal & academic portfolio websites with full CMS control.",
      roleAndContribution:
        "End-to-end design, Next.js + Prisma + PostgreSQL architecture, custom academic crest branding, CMS implementation, and Vercel + Neon deployment by CSoft IT Solutions.",
      status: "Live",
      isFeatured: false,
      isPublished: true,
      officialPageUrl: "https://gsfcu.gsfcuniversity.ac.in/DCSIT/Pages/FacultyProfile.aspx?id=129",
      liveUrl: "https://anjali-diwan-portfolio.vercel.app",
      coverImageUrl: "/assets/illustrations/web-development.svg",
      technologies: ["Next.js 15", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Master Admin CMS"],
      sortOrder: 4,
      categoryId: categoryMap["Web Development"],
    },
  });

  // 10. Experience Timeline
  const expCount = await prisma.experience.count();
  if (expCount === 0) {
    await prisma.experience.createMany({
      data: [
        {
          company: "GSFC University",
          role: "System Analyst cum Developer — ITeS",
          location: "Vadodara, Gujarat",
          durationLabel: "Current Role",
          isCurrent: true,
          description:
            "Leading software development, system analysis, digital systems implementation, LMS administration, database management, and technical coordination within the ITeS team.",
          responsibilities: [
            "Software development and system analysis for institutional digital solutions",
            "Moodle LMS implementation, configuration, and technical coordination (including LearningPlex)",
            "Guidance and coordination of student development team initiatives",
            "Database management, troubleshooting, deployment support, and user support",
          ],
          technologies: ["Moodle LMS", "PHP", "ASP.NET", "SQL Server", "MySQL", "Web Systems", "System Analysis"],
          isPublished: true,
          sortOrder: 1,
        },
        {
          company: "Team Tranquil Software Solutions (P) Ltd.",
          role: "Senior Dot Net Software Developer",
          location: "Gujarat",
          durationLabel: "March 2020 – September 2022",
          isCurrent: false,
          description:
            "Engineered cross-platform mobile and web enterprise applications using C#, .NET, MVC, and Xamarin.",
          responsibilities: [
            "Cross-platform mobile and software application development using Xamarin and C#",
            ".NET and MVC web application development and backend engineering",
            "Application debugging, API integration, and production issue resolution",
          ],
          technologies: ["Xamarin", "C#", ".NET", "MVC", "REST APIs", "SQL Server"],
          isPublished: true,
          sortOrder: 2,
        },
        {
          company: "Hard n Soft Consultancy",
          role: ".NET Web Developer and Trainer",
          location: "Gujarat",
          durationLabel: "February 2018 – February 2020",
          isCurrent: false,
          description:
            "Developed multi-tier .NET web applications and Web Services while delivering technical software training and ERP/reporting integration.",
          responsibilities: [
            "Web application engineering using C# and three-tier architecture",
            "Web Services, PhoneGap mobile integration, and SQL Server database work",
            "SAP Business One ERP integration and Crystal Reports development",
            "Conducting structured software development training",
          ],
          technologies: ["C#", "Three-Tier Architecture", "Web Services", "PhoneGap", "SQL Server", "SAP Business One ERP", "Crystal Reports"],
          isPublished: true,
          sortOrder: 3,
        },
        {
          company: "Galaxy Technologies",
          role: "PHP Developer and IT Trainer",
          location: "Gujarat",
          durationLabel: "December 2016 – January 2018",
          isCurrent: false,
          description:
            "Built custom PHP and MySQL web applications and delivered practical IT and web development training.",
          responsibilities: [
            "PHP web application and backend development with MySQL",
            "Frontend development using HTML, CSS, JavaScript, and Bootstrap",
            "Delivering hands-on IT and programming training",
          ],
          technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "Bootstrap"],
          isPublished: true,
          sortOrder: 4,
        },
        {
          company: "Veer Infotech",
          role: "Android Developer",
          location: "Gujarat",
          durationLabel: "July 2016 – October 2016",
          isCurrent: false,
          description:
            "Developed native Android mobile application components, UI screens, and backend API integrations.",
          responsibilities: [
            "Android application screen design and mobile logic implementation",
            "API integration and testing across Android devices",
          ],
          technologies: ["Android", "Java", "Mobile UI", "REST APIs"],
          isPublished: true,
          sortOrder: 5,
        },
      ],
    });
  }

  // 11. Skills & Categories (NO fake percentage ratings)
  const skillCatData = [
    {
      name: "Programming Languages",
      slug: "programming-languages",
      iconName: "Code2",
      description: "Core languages for web, backend, and mobile development",
      skills: ["C#", "PHP", "JavaScript", "Dart", "HTML", "CSS"],
    },
    {
      name: "Frameworks and Platforms",
      slug: "frameworks-and-platforms",
      iconName: "Layers",
      description: "Web, enterprise .NET, and cross-platform mobile frameworks",
      skills: [
        "ASP.NET",
        "ASP.NET MVC",
        "ASP.NET Core MVC",
        ".NET Framework",
        "ADO.NET",
        "Xamarin",
        "Flutter",
        "Bootstrap",
        "PhoneGap",
      ],
    },
    {
      name: "Backend and API",
      slug: "backend-and-api",
      iconName: "Network",
      description: "Service-oriented backends and clean API integrations",
      skills: ["REST APIs", "Web API", "Web Services", "Backend development", "API integration"],
    },
    {
      name: "Databases",
      slug: "databases",
      iconName: "Database",
      description: "Relational data modeling, querying, and administration",
      skills: ["SQL Server", "MySQL", "Oracle"],
    },
    {
      name: "Reporting and ERP",
      slug: "reporting-and-erp",
      iconName: "FileSpreadsheet",
      description: "Business intelligence reporting and ERP software integration",
      skills: ["Crystal Reports", "SAP Business One ERP"],
    },
    {
      name: "AI and Automation",
      slug: "ai-and-automation",
      iconName: "Sparkles",
      description: "Modern AI assistants, APIs, and workflow automation",
      skills: ["OpenAI API integration", "AI-powered systems", "AI assistants", "Automation", "CRM integration"],
    },
    {
      name: "IT and Systems Management",
      slug: "it-and-systems-management",
      iconName: "ShieldCheck",
      description: "Operational reliability, deployment, support, and administration",
      skills: [
        "Database backup and restore",
        "Technical support",
        "Software troubleshooting",
        "Application deployment",
        "User support",
        "Security support",
        "Licensing support",
        "System implementation",
      ],
    },
  ];

  for (let i = 0; i < skillCatData.length; i++) {
    const cat = skillCatData[i];
    const createdCat = await prisma.skillCategory.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        name: cat.name,
        slug: cat.slug,
        iconName: cat.iconName,
        description: cat.description,
        sortOrder: i + 1,
        isPublished: true,
      },
    });
    const existingSkillCount = await prisma.skill.count({
      where: { categoryId: createdCat.id },
    });
    if (existingSkillCount === 0) {
      await prisma.skill.createMany({
        data: cat.skills.map((skillName, idx) => ({
          name: skillName,
          iconName: cat.iconName,
          categoryId: createdCat.id,
          sortOrder: idx + 1,
          isPublished: true,
        })),
      });
    }
  }

  // 12. Education
  const eduCount = await prisma.education.count();
  if (eduCount === 0) {
    await prisma.education.createMany({
      data: [
        {
          degree: "MSc Computer Application",
          institution: "Veer Narmad South Gujarat University (VNSGU)",
          location: "Gujarat",
          yearLabel: "2016",
          recognition: "Third rank in College M.Sc. CA Semester 1.",
          highlights: "Postgraduate specialization in computer applications, software engineering, and database systems.",
          isPublished: true,
          sortOrder: 1,
        },
        {
          degree: "BSc Computer Science and Technology",
          institution: "Veer Narmad South Gujarat University (VNSGU)",
          location: "Gujarat",
          yearLabel: "2014",
          recognition: "",
          highlights: "Undergraduate foundation in computer science, programming, and systems.",
          isPublished: true,
          sortOrder: 2,
        },
        {
          degree: "Higher Secondary Certificate (HSc)",
          institution: "Gujarat Secondary and Higher Secondary Education Board",
          location: "Gujarat",
          yearLabel: "2011",
          recognition: "",
          highlights: "",
          isPublished: true,
          sortOrder: 3,
        },
        {
          degree: "Secondary School Certificate (SSc)",
          institution: "Board of Secondary Education, Madhya Pradesh",
          location: "Madhya Pradesh",
          yearLabel: "2009",
          recognition: "",
          highlights: "",
          isPublished: true,
          sortOrder: 4,
        },
      ],
    });
  }

  // 13. Recognition & Certificates (clearly labeled placeholder until real upload)
  const certCount = await prisma.certificate.count();
  if (certCount === 0) {
    await prisma.certificate.create({
      data: {
        title: "Certificate of Appreciation — LearningPlex LMS Development & Launch",
        issuer: "GSFC University",
        issueDate: "September 3, 2026",
        description:
          "Official recognition for contributions toward the LearningPlex Moodle-based Learning Management System development, implementation, coordination, and launch at GSFC University.",
        imageUrl: "/assets/certificates/learningplex-certificate-placeholder.svg",
        fileUrl: "",
        isPlaceholder: true,
        isPublished: true,
        sortOrder: 1,
      },
    });
  }

  // 14. SEO Settings for all pages
  const seoPages = [
    {
      pageKey: "home",
      pageTitle: "CSoft IT Solutions | Turning Ideas into Digital Solutions — Balwant Kaur Sundarani",
      metaDescription:
        "CSoft IT Solutions is the personal IT brand of Balwant Kaur Sundarani — offering web development, software engineering, database solutions, AI integration, Moodle LMS, and website management.",
      keywords: "CSoft IT Solutions, Balwant Kaur Sundarani, Software Developer, Web Development, ASP.NET Core, PHP, Moodle LMS",
    },
    {
      pageKey: "about",
      pageTitle: "About Balwant Kaur Sundarani | CSoft IT Solutions",
      metaDescription:
        "Learn about Balwant Kaur Sundarani — System Analyst cum Developer and Senior Software Developer with over 6 years of experience across .NET, PHP, databases, AI, and LMS solutions.",
      keywords: "Balwant Kaur Sundarani, System Analyst cum Developer, Senior Software Developer, GSFC University",
    },
    {
      pageKey: "services",
      pageTitle: "IT & Software Development Services | CSoft IT Solutions",
      metaDescription:
        "Explore 12 specialized services including Web Development, PHP, ASP.NET Core MVC, REST APIs, Database Solutions, AI & Automation, Mobile Apps, Moodle LMS, and Website Management.",
      keywords: "Web Development, ASP.NET Core MVC, PHP Development, Database Solutions, AI Integration, Moodle LMS",
    },
    {
      pageKey: "portfolio",
      pageTitle: "Portfolio & Projects | CSoft IT Solutions",
      metaDescription:
        "Selected digital solutions and software projects including LearningPlex GSFC University LMS, Shabd Power, and Document Management System.",
      keywords: "LearningPlex, GSFC University LMS, Portfolio, Software Projects",
    },
    {
      pageKey: "projects/learningplex",
      pageTitle: "LearningPlex Case Study — GSFC University LMS | CSoft IT Solutions",
      metaDescription:
        "Case study of LearningPlex, the Moodle-based Learning Management System at GSFC University launched on September 3, 2026.",
      keywords: "LearningPlex, GSFC University, Moodle LMS, Case Study",
    },
    {
      pageKey: "experience",
      pageTitle: "Professional Experience Timeline | Balwant Kaur Sundarani",
      metaDescription:
        "Career timeline spanning GSFC University, Team Tranquil Software Solutions, Hard n Soft Consultancy, Galaxy Technologies, and Veer Infotech.",
      keywords: "Software Developer Experience, GSFC University, Senior Dot Net Developer",
    },
    {
      pageKey: "skills",
      pageTitle: "Technical Skills & Stack | CSoft IT Solutions",
      metaDescription:
        "Programming languages, .NET & PHP frameworks, REST APIs, SQL Server, MySQL, Oracle, OpenAI integration, and IT systems management capabilities.",
      keywords: "C#, PHP, ASP.NET Core, Flutter, SQL Server, MySQL, Oracle, OpenAI API",
    },
    {
      pageKey: "education",
      pageTitle: "Education & Academic Recognition | Balwant Kaur Sundarani",
      metaDescription:
        "Academic qualifications including MSc Computer Application (Third Rank Sem 1) and BSc Computer Science & Technology from VNSGU.",
      keywords: "MSc Computer Application, VNSGU, BSc Computer Science",
    },
    {
      pageKey: "recognition",
      pageTitle: "Recognition & Certificates | CSoft IT Solutions",
      metaDescription:
        "Professional appreciation and academic recognition including the Certificate of Appreciation for LearningPlex LMS Development & Launch at GSFC University.",
      keywords: "Certificate of Appreciation, LearningPlex, GSFC University",
    },
    {
      pageKey: "website-management",
      pageTitle: "Website Management & Technical Support | CSoft IT Solutions",
      metaDescription:
        "Ongoing website updates, security maintenance, database backups, performance optimization, and technical support for institutions and organizations.",
      keywords: "Website Management, Website Maintenance, Database Backups, Technical Support",
    },
    {
      pageKey: "contact",
      pageTitle: "Contact CSoft IT Solutions | Balwant Kaur Sundarani",
      metaDescription:
        "Get in touch with Balwant Kaur Sundarani at CSoft IT Solutions for web development, software systems, AI workflows, LMS platforms, or website management.",
      keywords: "Contact CSoft IT Solutions, Balwant Kaur Sundarani Email, LinkedIn",
    },
  ];

  for (const seo of seoPages) {
    await prisma.sEOSettings.upsert({
      where: { pageKey: seo.pageKey },
      update: {},
      create: {
        ...seo,
        canonicalUrl: "",
        ogTitle: seo.pageTitle,
        ogDescription: seo.metaDescription,
        ogImageUrl: "/assets/social/og-image.png",
        noIndex: false,
      },
    });
  }

  console.log("CSoft IT Solutions database seeded successfully.");
}

if (require.main === module) {
  runSeed()
    .then(async () => {
      await prisma.$disconnect();
    })
    .catch(async (e) => {
      console.error("Seed error:", e);
      await prisma.$disconnect();
      process.exit(1);
    });
}
