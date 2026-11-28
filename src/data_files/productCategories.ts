export const productCategories = {
  dispenseret: {
    title: 'Dispenserë',
    icon: 'house',
    description: 'Për faculeta dhe higjienën e duarve.',
  },
  'aromatizim-dhe-freski': {
    title: 'Aromatizim dhe freski',
    icon: 'sparks',
    description: 'Aromatizues dhe freskues për ambiente të brendshme.',
  },
  'mbrojtje-nga-insektet': {
    title: 'Mbrojtje nga insektet',
    icon: 'house',
    description: 'Pajisje për kontrollin e mizave.',
  },
  'pajisje-pastrimi': {
    title: 'Pajisje pastrimi',
    icon: 'tools',
    description: 'Karroca dhe sisteme për pastrimin e dyshemeve.',
  },
  'produkte-per-hoteleri': {
    title: 'Produkte për hoteleri',
    icon: 'house',
    description: 'Furnizime për hapësirat e mikpritjes.',
  },
  'produkte-higjienike': {
    title: 'Produkte higjienike',
    icon: 'sparks',
    description: 'Faculeta të lagura të paketuara individualisht.',
  },
  'produkte-mjekesore': {
    title: 'Produkte mjekësore',
    icon: 'checkCircle',
    description: 'Letër njëpërdorimëshe për shtretër ekzaminimi.',
  },
} as const;

export type ProductCategory = keyof typeof productCategories;
export const productCategoryIds = Object.keys(
  productCategories
) as ProductCategory[];
