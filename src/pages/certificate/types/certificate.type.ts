export type Classification =
  | 'trainee'
  | 'appreciation'
  | 'congratulations'
  | 'event'
  | 'advertise'
  | 'other';

export type Accessibility = 'private' | 'public';
export type Language = 'EN' | 'AR';

type Background = {
  url: string;
  size: [number, number];
}

type Image = {
  url: string;
  rounded: number;
  size: [number, number];
  position: [number, number];
  opacity: number;
}

type Text = {
  content: string;
  size: [number, number]; // [width, height]
  position: [number, number]; // [x, y]
  fontSize: number;
  family: 'Amiri' | 'Cairo' | 'Qahiri' | 'Rakkas' | 'ReemKufi' | 'Rubik' |
  'BigShoulders' | 'BigShouldersStencil' | 'lansui' | 'jaini' |
  'PlaywriteHU' | 'Ponomar' | 'Roboto' | 'RockSalt' | 'Tektur';
  color: string;
  opacity: number;
  weight: 'Thin' | 'ExtraLight' | 'Light' | 'Regular' | 'Medium' |
  'SemiBold' | 'Bold' | 'ExtraBold' | 'Black';
  align: 'left' | 'center' | 'right';
}

type QR = {
  position: [number, number];
  width: number;
  color: string;
}

export type Certificate = {
  id: string;
  classification: Classification;
  name: string;
  accessibility: Accessibility;
  owner: string | null;
  price: number;
  language: Language;
  background: Background;
  images: Image[];
  texts?: Text[];
  qr: QR;
};
