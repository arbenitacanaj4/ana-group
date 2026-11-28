/**
 * Icon geometry. Entries hold only what an SVG needs to draw itself
 * (paths, viewBox, stroke/fill defaults). Sizing, colour and state classes are
 * decided at the call site via `<Icon name="…" class="…" />`.
 */
export interface IconDefinition {
  paths: { d: string; class?: string }[];
  viewBox: string;
  width?: number;
  height?: number;
  fill?: string;
  fillRule?: 'evenodd' | 'nonzero' | 'inherit';
  clipRule?: 'evenodd' | 'nonzero' | 'inherit';
  stroke?: string;
  strokeWidth?: string;
  strokeLinecap?: 'butt' | 'round' | 'square' | 'inherit';
  strokeLinejoin?: 'round' | 'inherit' | 'miter' | 'bevel';
}

export const Icons = {
  facebook: {
    paths: [
      {
        d: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
      },
    ],
    viewBox: '0 0 24 24',
    fill: 'currentColor',
  },
  mapPin: {
    paths: [
      {
        d: 'M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
      },
      {
        d: 'M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z',
      },
    ],
    viewBox: '0 0 24 24',
    fill: 'none',
    strokeWidth: '1.5',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    stroke: 'currentColor',
  },
  phone: {
    paths: [
      {
        d: 'M6.6 3H4.5A1.5 1.5 0 0 0 3 4.5C3 13.61 10.39 21 19.5 21a1.5 1.5 0 0 0 1.5-1.5v-2.1a1.5 1.5 0 0 0-1.03-1.42l-3.1-1.03a1.5 1.5 0 0 0-1.54.36l-1.3 1.3a13 13 0 0 1-6.64-6.64l1.3-1.3a1.5 1.5 0 0 0 .36-1.54L8.02 4.03A1.5 1.5 0 0 0 6.6 3Z',
      },
    ],
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.7',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  },
  email: {
    paths: [
      {
        d: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-2 2 9 6 9-6',
      },
    ],
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.7',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  },
  instagram: {
    paths: [
      {
        d: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm8.5 9a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM17 7h.01',
      },
    ],
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  },
  groups: {
    paths: [
      {
        d: 'm150-400 82-80-82-82-80 82 80 80Zm573-10 87-140 88 140H723Zm-243-70q-50 0-85-35t-35-85q0-51 35-85.5t85-34.5q51 0 85.5 34.5T600-600q0 50-34.5 85T480-480Zm.351-180Q455-660 437.5-642.851t-17.5 42.5Q420-575 437.351-557.5t43 17.5Q506-540 523-557.351t17-43Q540-626 522.851-643t-42.5-17ZM480-600ZM0-240v-53q0-39.464 42-63.232T150.398-380q12.158 0 23.38.5T196-377.273q-8 17.273-12 34.842-4 17.57-4 37.431v65H0Zm240 0v-65q0-65 66.5-105T480-450q108 0 174 40t66 105v65H240Zm570-140q67.5 0 108.75 23.768T960-293v53H780v-65q0-19.861-3.5-37.431Q773-360 765-377.273q11-1.727 22.171-2.227 11.172-.5 22.829-.5Zm-330.2-10Q400-390 350-366q-50 24-50 61v5h360v-6q0-36-49.5-60t-130.7-24Zm.2 90Z',
      },
    ],
    width: 48,
    height: 48,
    viewBox: '0 -960 960 960',
    fill: 'currentColor',
  },
  tools: {
    paths: [
      {
        d: 'M764-80q-6 0-11-2t-10-7L501-331q-5-5-7-10t-2-11q0-6 2-11t7-10l85-85q5-5 10-7t11-2q6 0 11 2t10 7l242 242q5 5 7 10t2 11q0 6-2 11t-7 10l-85 85q-5 5-10 7t-11 2Zm0-72 43-43-200-200-43 43 200 200ZM195-80q-6 0-11.5-2T173-89l-84-84q-5-5-7-10.5T80-195q0-6 2-11t7-10l225-225h85l38-38-175-175h-57L80-779l99-99 125 125v57l175 175 130-130-67-67 56-56H485l-18-18 128-128 18 18v113l56-56 169 169q15 15 23.5 34.5T870-600q0 20-6.5 38.5T845-528l-85-85-56 56-52-52-211 211v84L216-89q-5 5-10 7t-11 2Zm0-72 200-200v-43h-43L152-195l43 43Zm0 0-43-43 22 21 21 22Zm569 0 43-43-43 43Z',
      },
    ],
    width: 48,
    height: 48,
    viewBox: '0 -960 960 960',
    fill: 'currentColor',
  },
  house: {
    paths: [
      {
        d: 'M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205 3 1m1.5.5-1.5-.5M6.75 7.364V3h-3v18m3-13.636 10.5-3.819',
      },
    ],
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    strokeWidth: '1.5',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    stroke: 'currentColor',
  },
  checkCircle: {
    paths: [
      {
        d: 'M10 18a8 8 0 100-16 8 8 0 000 16zM13.707 8.293a1 1 0 00-1.414-1.414L9 10.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z',
      },
    ],
    viewBox: '0 0 20 20',
    fill: 'currentColor',
    fillRule: 'evenodd',
    clipRule: 'evenodd',
  },
  earth: {
    paths: [
      {
        d: 'm20.893 13.393-1.135-1.135a2.252 2.252 0 0 1-.421-.585l-1.08-2.16a.414.414 0 0 0-.663-.107.827.827 0 0 1-.812.21l-1.273-.363a.89.89 0 0 0-.738 1.595l.587.39c.59.395.674 1.23.172 1.732l-.2.2c-.212.212-.33.498-.33.796v.41c0 .409-.11.809-.32 1.158l-1.315 2.191a2.11 2.11 0 0 1-1.81 1.025 1.055 1.055 0 0 1-1.055-1.055v-1.172c0-.92-.56-1.747-1.414-2.089l-.655-.261a2.25 2.25 0 0 1-1.383-2.46l.007-.042a2.25 2.25 0 0 1 .29-.787l.09-.15a2.25 2.25 0 0 1 2.37-1.048l1.178.236a1.125 1.125 0 0 0 1.302-.795l.208-.73a1.125 1.125 0 0 0-.578-1.315l-.665-.332-.091.091a2.25 2.25 0 0 1-1.591.659h-.18c-.249 0-.487.1-.662.274a.931.931 0 0 1-1.458-1.137l1.411-2.353a2.25 2.25 0 0 0 .286-.76m11.928 9.869A9 9 0 0 0 8.965 3.525m11.928 9.868A9 9 0 1 1 8.965 3.525',
      },
    ],
    viewBox: '0 0 24 24',
    fill: 'none',
    strokeWidth: '1.5',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    stroke: 'currentColor',
  },
  sparks: {
    paths: [
      {
        d: 'M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z',
      },
    ],
    viewBox: '0 0 24 24',
    fill: 'none',
    strokeWidth: '1.5',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    stroke: 'currentColor',
  },
  arrowRight: {
    paths: [
      {
        d: 'm9 18 6-6-6-6',
      },
    ],
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    strokeWidth: '2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    stroke: 'currentColor',
  },
  openInNew: {
    paths: [
      {
        d: 'm4.5 19.5 15-15m0 0H8.25m11.25 0v11.25',
      },
    ],
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    strokeWidth: '3',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    stroke: 'currentColor',
  },
  menu: {
    paths: [
      {
        d: 'M3 6h18',
      },
      {
        d: 'M3 12h18',
      },
      {
        d: 'M3 18h18',
      },
    ],
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    strokeWidth: '2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    stroke: 'currentColor',
  },
  close: {
    paths: [
      {
        d: 'M18 6 6 18',
      },
      {
        d: 'm6 6 12 12',
      },
    ],
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    strokeWidth: '2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    stroke: 'currentColor',
  },
  moon: {
    paths: [
      {
        d: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z',
      },
    ],
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    strokeWidth: '2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    stroke: 'currentColor',
  },
  sun: {
    paths: [
      {
        d: 'M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z',
      },
      {
        d: 'M12 8a2 2 0 1 0 4 4',
      },
      {
        d: 'M12 2v2',
      },
      {
        d: 'M12 20v2',
      },
      {
        d: 'm4.93 4.93 1.41 1.41',
      },
      {
        d: 'm17.66 17.66 1.41 1.41',
      },
      {
        d: 'M2 12h2',
      },
      {
        d: 'M20 12h2',
      },
      {
        d: 'm6.34 17.66-1.41 1.41',
      },
      {
        d: 'm19.07 4.93-1.41 1.41',
      },
    ],
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    strokeWidth: '2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    stroke: 'currentColor',
  },
} satisfies Record<string, IconDefinition>;

export type IconName = keyof typeof Icons;

export function isIconName(value: string): value is IconName {
  return Object.hasOwn(Icons, value);
}

/** For icon names that arrive as plain strings (JSON data): fail the build on a typo. */
export function assertIconName(value: string): IconName {
  if (!isIconName(value)) throw new Error(`Unknown icon "${value}"`);
  return value;
}
