import { COMPANY } from '@data/constants';

export const copy = {
  site: {
    homeTitle: 'Ana Group | Produkte higjienike dhe pajisje pastrimi',
    description: `Produkte higjienike, pajisje pastrimi dhe furnizime për mikpritje për biznese dhe individë në ${COMPANY.marketsLocative}.`,
  },
  layout: {
    skipToContent: 'Kalo te përmbajtja',
    toggleNavigation: 'Hap ose mbyll menunë',
    darkTheme: 'Aktivizo pamjen e errët',
    lightTheme: 'Aktivizo pamjen e çelët',
  },
  home: {
    hero: {
      title:
        'Zgjidhje profesionale për <span class="text-brand-primary dark:text-brand-light">higjienë dhe pastërti.</span>',
      subTitle:
        'Produkte higjienike dhe pajisje pastrimi për biznese dhe ambiente të përditshme.',
      primaryBtn: 'Shiko produktet',
      secondaryBtn: 'Na kontaktoni',
      imageAlt: 'Dispenserë, një shishe me pompë dhe faculeta Ana Group',
    },
    categories: { title: 'Kategoritë e produkteve' },
    introduction: {
      title: 'Njihuni me Ana Group',
      description: `Ana Group furnizon biznese dhe individë me produkte higjienike, pajisje profesionale pastrimi dhe furnizime për mikpritje në ${COMPANY.marketsLocative}.`,
      link: 'Më shumë rreth nesh',
      imageAlt:
        'Duart me doreza gjatë montimit të një dispenseri Ana Group në mur',
    },
    featured: {
      title: 'Produkte të përzgjedhura',
      link: 'Shiko të gjitha produktet',
    },
    wipes: {
      title: 'Produktet tona. Identiteti juaj.',
      description:
        'Faculeta të lagura të personalizuara me logon e biznesit tuaj, të përshtatshme për restorante, kafene, hotele dhe ambiente të tjera mikpritjeje.',
      detail:
        'Një detaj i vogël që e bën shërbimin më të dallueshëm për klientët tuaj.',
      link: 'Kërko personalizim',
    },
    industries: {
      title: 'Industritë që shërbejmë',
      description:
        'Zgjidhje profesionale për higjienë dhe pastërti, të përshtatura për nevojat e industrive të ndryshme.',
      examples: [
        'Hotele dhe akomodim',
        'Restorante dhe kafene',
        'Zyra dhe ambiente biznesi',
        'Klinika dhe qendra mjekësore',
      ],
      imageAlt:
        'Dispenserë Ana Group pranë lavamanëve në një banjo profesionale',
    },
    strengths: {
      title: 'Çfarë ofron Ana Group',
      items: [
        {
          icon: 'checkCircle',
          title: 'Cilësi dhe funksionalitet',
          description:
            'Një gamë produktesh për nevoja të ndryshme të higjienës dhe pastrimit.',
        },
        {
          icon: 'groups',
          title: 'Furnizim dhe përkujdesje',
          description:
            'Synojmë furnizim të rregullt, çmime konkurruese dhe komunikim të qartë me klientët.',
        },
        {
          icon: 'sparks',
          title: 'Personalizim sipas kërkesës',
          description:
            'Faculeta të lagura me logon e biznesit tuaj, si pjesë e bashkëpunimit me klientët.',
        },
      ],
    },
    contact: {
      title: 'Çfarë ju nevojitet për ambientin tuaj?',
      description:
        'Na telefononi ose na shkruani për të diskutuar produktet dhe mundësitë e personalizimit.',
      link: 'Shko te kontakti',
    },
  } as const,
  about: {
    title: 'Rreth nesh',
    description: `Ana Group është kompani me seli në ${COMPANY.address.city}, e themeluar ${COMPANY.established.toLocaleLowerCase('sq')}, e specializuar në furnizimin me produkte higjienike, pajisje profesionale pastrimi dhe furnizime për mikpritje në ${COMPANY.marketsLocative}.`,
    founded: 'Themeluar',
    headquarters: 'Selia',
    markets: 'Tregjet',
    sections: [
      {
        title: 'Bashkëpunime me biznese',
        description:
          'Që nga themelimi, Ana Group ka ndërtuar bashkëpunime me partnerë të shumtë, përfshirë restorante, hotele, kafene, klinika dhe biznese të tjera, duke ofruar zgjidhje për nevojat e tyre të higjienës dhe pastrimit.',
      },
      {
        title: 'Gama e produkteve',
        description:
          'Katalogu ynë përfshin dispenserë, aromatizues, pajisje profesionale pastrimi dhe furnizime për hoteleri, gastronomi dhe ambiente mjekësore.',
      },
      {
        title: 'Zgjidhje të personalizuara',
        description:
          'Ofrojmë faculeta të lagura, të paketuara individualisht dhe të personalizuara me logon e biznesit tuaj.',
      },
      {
        title: 'Vlerat tona',
        description:
          'Vlerësojmë cilësinë, funksionalitetin dhe përkujdesjen ndaj klientit. Synojmë furnizim të rregullt, çmime konkurruese dhe bashkëpunime afatgjata.',
      },
    ],
  },
  products: {
    title: 'Produktet',
    description:
      'Shfletoni katalogun e Ana Group sipas kategorisë dhe na kontaktoni për pyetje rreth produkteve.',
    filter: 'Filtro sipas kategorisë',
    all: 'Të gjitha kategoritë',
    results: 'Produkte të shfaqura:',
    empty: 'Nuk u gjetën produkte për këtë kategori.',
    enquire: 'Pyet për produktin',
    enquirySubject: 'Pyetje për produktin:',
  },
  contact: {
    title: 'Kontakti',
    description:
      'Na kontaktoni për produkte, furnizime ose kërkesa për personalizim.',
    heading: 'Na kontaktoni',
    email: 'Email',
    location: 'Lokacioni',
    newTab: 'Hapet në një skedë të re',
  },
  notFound: {
    title: 'Faqja nuk u gjet',
    content:
      'Adresa mund të ketë ndryshuar. Mund të ktheheni te ballina ose te faqja e mëparshme.',
    goHome: 'Kthehu në ballinë',
    goBack: 'Kthehu mbrapa',
  },
};
