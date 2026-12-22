const siteUrl = 'https://tronitix.in'

export const pageMetadata = {
  '/': {
    title: 'Project Development Company in Tamil Nadu | Tronitix',
    description: 'Looking for a project development company? Tronitix builds final-year engineering projects, hardware, PCB, embedded, IoT and software solutions in Nagercoil, Tamil Nadu and across India.',
    canonical: `${siteUrl}/`
  },
  '/guides': {\n    title: 'Engineering Project Guides for Students | Tronitix',\n    description: 'Practical engineering project guides covering topic selection, feasibility, planning and development for CSE, IT, ECE and EEE students.',\n    canonical: `${siteUrl}/guides/`\n  },\n  '/guides/how-to-choose-final-year-engineering-project': {\n    title: 'How to Choose a Final-Year Engineering Project | Tronitix',\n    description: 'Learn how to choose a final-year engineering project by checking problem relevance, department fit, feasibility, budget, timeline and measurable objectives.',\n    canonical: `${siteUrl}/guides/how-to-choose-final-year-engineering-project/`\n  },\n  '/projects': {
    title: 'Hardware, IoT & Software Projects | Tronitix',
    description: 'Explore Tronitix engineering projects, from embedded hardware and connected IoT prototypes to custom software and AI-assisted systems.',
    canonical: `${siteUrl}/projects/`
  },
  '/services/custom-software-development': {
    title: 'Custom Software Development | Tronitix',
    description: 'Custom web applications, business platforms, dashboards and APIs designed around your workflows and operational requirements.',
    canonical: `${siteUrl}/services/custom-software-development/`,
    service: 'custom-software-development'
  },
  '/services/hardware-prototyping': {
    title: 'Hardware Prototyping & PCB Design | Tronitix',
    description: 'Electronics prototyping, PCB-oriented development and hardware integration for proof-of-concept products and connected devices.',
    canonical: `${siteUrl}/services/hardware-prototyping/`,
    service: 'hardware-prototyping'
  },
  '/services/iot-integration': {
    title: 'IoT Development & Integration | Tronitix',
    description: 'Connected devices, sensor data, monitoring dashboards and device-to-cloud workflows for practical IoT systems.',
    canonical: `${siteUrl}/services/iot-integration/`,
    service: 'iot-integration'
  },
  '/services/system-integration': {
    title: 'System Integration | Tronitix',
    description: 'Integration of existing systems, devices, APIs and software into connected workflows.',
    canonical: `${siteUrl}/services/system-integration/`,
    service: 'system-integration'
  },
  '/services/final-year-projects': {
    title: 'Final Year Project Development Company | Tronitix',
    description: 'Tronitix supports final-year engineering project development in hardware, PCB, embedded systems, IoT and software, from project planning to prototype and demonstration in Tamil Nadu.',
    canonical: `${siteUrl}/services/final-year-projects/`,
    service: 'final-year-projects'
  },
  '/services/workshops-webinars': {
    title: 'Technology Workshops & Webinars | Tronitix',
    description: 'Practical learning sessions covering technology, engineering and software development skills.',
    canonical: `${siteUrl}/services/workshops-webinars/`,
    service: 'workshops-webinars'
  }
}

export const servicePages = {
  'custom-software-development': {
    title: 'Custom Software Development',
    intro: 'Software should fit the way your organisation works. Tronitix designs and develops tailored digital systems, from web applications and dashboards to APIs and management platforms.',
    items: ["Business and workflow-focused web applications","Management systems and dashboards","API development and system integration","Responsive interfaces for desktop and mobile"],
    focus: 'We begin by understanding the problem, map the required workflows, design the system, then build and test the software around the agreed requirements.'
  },
  'hardware-prototyping': {
    title: 'Hardware Prototyping & PCB Design',
    intro: 'Turn an electronics concept into a testable prototype. Tronitix works across electronic systems, component integration and iterative hardware development.',
    items: ["Electronics and embedded hardware prototypes","PCB design and development support","Sensor, actuator and peripheral integration","Prototype testing and refinement"],
    focus: 'The work moves from requirements and architecture through component selection, prototype assembly, integration and validation.'
  },
  'iot-integration': {
    title: 'IoT Development & Integration',
    intro: 'Connect physical devices with useful data and software. Tronitix develops IoT workflows that bring together sensors, embedded devices, connectivity and monitoring interfaces.',
    items: ["Sensor-based connected devices","Device-to-dashboard data workflows","Monitoring interfaces and alerts","Device and software integration"],
    focus: 'We define what needs to be measured, select suitable sensing and connectivity approaches, then integrate the device and monitoring workflow.'
  },
  'system-integration': {
    title: 'System Integration',
    intro: 'When devices and software need to work together, integration matters. Tronitix connects system components into a coordinated workflow based on the project requirements.',
    items: ["Hardware and software integration","API and application connectivity","Device-to-platform workflows","Integration testing and troubleshooting"],
    focus: 'We identify system boundaries and data flows, connect the required components, and test the integrated workflow.'
  },
  'final-year-projects': {
    title: 'Final-Year Project Development for Engineering Students',
    intro: 'Searching for a final-year project development company? Tronitix helps engineering students plan and develop practical hardware and software projects, including embedded systems, IoT, PCB-based prototypes and application development. Based in Nagercoil, Tamil Nadu, we work with students to shape project ideas into demonstrable engineering solutions.',
    items: ["Final-year CSE, IT, ECE, EEE and related engineering project development","Embedded systems, Arduino, ESP32 and microcontroller projects","IoT, sensor-based and wireless monitoring prototypes","PCB design support, electronics integration and testing","Web applications, mobile applications and software projects","Project documentation guidance and prototype demonstration support"],
    focus: 'We start by understanding the student’s department, project requirements, budget and academic evaluation criteria. The scope and deliverables are agreed before development. Students should understand their implementation and follow their institution’s rules for project work.'
  },
  'workshops-webinars': {
    title: 'Technology Workshops & Webinars',
    intro: 'Learn by exploring practical technology concepts. Tronitix conducts workshops and webinars intended to help learners build engineering and development skills.',
    items: ["Practical technology learning sessions","Hardware, IoT and software topics","Guided demonstrations and exercises","Sessions for students and learners"],
    focus: 'Topics, duration, format and learning outcomes are planned according to the audience and session requirements.'
  }
}

export function createStructuredData(route, products, services) {
  const isProjectsPage = route === '/projects'
  const servicePage = pageMetadata[route]?.service ? servicePages[pageMetadata[route].service] : null
  const canonical = pageMetadata[route]?.canonical ?? `${siteUrl}/`
  const title = pageMetadata[route]?.title ?? pageMetadata['/'].title
  const description = pageMetadata[route]?.description ?? pageMetadata['/'].description

  const organization = {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'Tronitix',
    url: `${siteUrl}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/logo.png`,
      width: 113,
      height: 114
    },
    email: 'support@tronitix.in',
    telephone: '+91 9489309512',
    description: 'Tronitix engineers custom hardware, embedded systems, IoT products and software in Tamil Nadu.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '39 E/3-2, Faith Complex, Anandan Nagar, Medical College Road, Ranithottam',
      addressLocality: 'Nagercoil',
      addressRegion: 'Tamil Nadu',
      postalCode: '629001',
      addressCountry: 'IN'
    },
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Tamil Nadu'
      },
      {
        '@type': 'Country',
        name: 'India'
      }
    ],
    knowsAbout: [
      'Hardware prototyping',
      'Embedded systems',
      'Internet of Things',
      'Custom software development',
      'Robotics',
      'Product engineering',
      'Final-year engineering project development',
      'PCB design',
      'Engineering project prototyping'
    ],
    ...(services?.length ? {
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Engineering and technology services',
        itemListElement: services.map(([name, serviceDescription]) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name,
            description: serviceDescription,
            provider: { '@id': `${siteUrl}/#organization` }
          }
        }))
      }
    } : {})
  }

  const webpage = {
    '@type': isProjectsPage ? 'CollectionPage' : 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#organization` },
    inLanguage: 'en-IN',
    ...(isProjectsPage ? {
      mainEntity: {
        '@type': 'ItemList',
        name: 'Tronitix engineering projects',
        numberOfItems: products.length,
        itemListElement: products.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'CreativeWork',
            name: project.title,
            description: project.text,
            genre: project.category,
            creator: { '@id': `${siteUrl}/#organization` }
          }
        }))
      }
    } : {})
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: 'Tronitix',
        publisher: { '@id': `${siteUrl}/#organization` },
        inLanguage: 'en-IN'
      },
      ...(servicePage ? [{
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: servicePage.title,
        description,
        provider: { '@id': `${siteUrl}/#organization` },
        areaServed: ['Tamil Nadu', 'India']
      }] : []),
      webpage
    ]
  }
}
