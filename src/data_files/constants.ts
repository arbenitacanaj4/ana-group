import socialImage from '@images/social.png';

export const SITE = {
  title: 'Ana Group',
  lang: 'sq',
  ogLocale: 'sq_AL',
  // Browser metadata requires a literal color. Match brand-primary in brand.css.
  themeColor: '#103654',
};

export const OG = { image: socialImage };

const address = {
  city: 'Ferizaj',
  postalCode: '70000',
  country: 'Kosovë',
  countryCode: 'XK',
};

const markets = [
  { name: 'Kosovë', locative: 'Kosovë' },
  { name: 'Shqipëri', locative: 'Shqipëri' },
  { name: 'Maqedoni e Veriut', locative: 'Maqedoni të Veriut' },
] as const;
const marketList = new Intl.ListFormat('sq');

export const COMPANY = {
  markets,
  marketsLabel: marketList.format(markets.map(market => market.name)),
  marketsLocative: marketList.format(markets.map(market => market.locative)),
  established: 'Në fillim të vitit 2025',
  address,
  location: [address.city, address.postalCode, address.country].join(', '),
  email: 'Anagroupks71@gmail.com',
  phones: [
    { title: 'Telefoni', number: '+38344106080', label: '+383 44 106 080' },
    {
      title: 'Telefoni alternativ',
      number: '+38344984839',
      label: '+383 44 984 839',
    },
  ],
  socials: [
    {
      platform: 'Instagram',
      label: '@ana_group_ks',
      url: 'https://www.instagram.com/ana_group_ks/',
      icon: 'instagram',
    },
    {
      platform: 'Facebook',
      label: SITE.title,
      url: 'https://www.facebook.com/p/Ana-Group-61574732858068/',
      icon: 'facebook',
    },
  ],
  slogan: 'Ana Group – Partneri juaj për higjienë dhe pastërti.',
} as const;
