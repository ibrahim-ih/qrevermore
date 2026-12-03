import type {
  QrContent,
  QrContentType,
  VCardContent,
  WifiContent,
  WifiSecurity,
} from '@qrevermore/qr';

import {
  applyPreset,
  DEFAULT_DESIGN,
  type Design,
  type DesignPatch,
  updateDesign,
} from './design.ts';

/**
 * What the user typed, kept per type: switching from Wi-Fi to URL and back keeps both forms.
 * Values are the raw form strings; `contentOf()` turns the current form into engine content.
 */
export interface GeneratorState {
  type: QrContentType;
  design: Design;
  url: { url: string };
  text: { text: string };
  wifi: { ssid: string; password: string; security: WifiSecurity; hidden: boolean };
  vcard: {
    firstName: string;
    lastName: string;
    organization: string;
    title: string;
    mobile: string;
    workPhone: string;
    email: string;
    website: string;
    street: string;
    postalCode: string;
    city: string;
    country: string;
    note: string;
  };
}

export type FormValues<T extends QrContentType> = GeneratorState[T];

export type GeneratorAction =
  | { kind: 'type'; type: QrContentType }
  | { kind: 'design'; patch: DesignPatch }
  | { kind: 'preset'; id: string }
  | {
      [T in QrContentType]: { kind: 'update'; type: T; patch: Partial<GeneratorState[T]> };
    }[QrContentType];

export const INITIAL_STATE: GeneratorState = {
  type: 'url',
  design: DEFAULT_DESIGN,
  url: { url: '' },
  text: { text: '' },
  wifi: { ssid: '', password: '', security: 'WPA', hidden: false },
  vcard: {
    firstName: '',
    lastName: '',
    organization: '',
    title: '',
    mobile: '',
    workPhone: '',
    email: '',
    website: '',
    street: '',
    postalCode: '',
    city: '',
    country: '',
    note: '',
  },
};

export function generatorReducer(state: GeneratorState, action: GeneratorAction): GeneratorState {
  switch (action.kind) {
    case 'type':
      return state.type === action.type ? state : { ...state, type: action.type };
    case 'update':
      return { ...state, [action.type]: { ...state[action.type], ...action.patch } };
    case 'design':
      return { ...state, design: updateDesign(state.design, action.patch) };
    case 'preset':
      return { ...state, design: applyPreset(state.design, action.id) };
  }
}

/** True while the current form has nothing typed in it: no code, no error to show yet. */
export function isBlank(state: GeneratorState): boolean {
  const values = Object.entries(state[state.type]).filter(
    ([key]) => key !== 'security' && key !== 'hidden',
  );
  return values.every(([, value]) => typeof value !== 'string' || !value.trim());
}

/** The current form as engine content. */
export function contentOf(state: GeneratorState): QrContent {
  switch (state.type) {
    case 'url':
      return { type: 'url', url: state.url.url };
    case 'text':
      return { type: 'text', text: state.text.text };
    case 'wifi': {
      const wifi: WifiContent = state.wifi;
      return { type: 'wifi', ...wifi };
    }
    case 'vcard': {
      const v = state.vcard;
      const contact: VCardContent = {
        firstName: v.firstName,
        lastName: v.lastName,
        organization: v.organization,
        title: v.title,
        phones: [
          { type: 'cell', number: v.mobile },
          { type: 'work', number: v.workPhone },
        ],
        email: v.email,
        website: v.website,
        address: { street: v.street, postalCode: v.postalCode, city: v.city, country: v.country },
        note: v.note,
      };
      return { type: 'vcard', ...contact };
    }
  }
}
