import { describe, expect, it } from 'vitest';

import { DEFAULT_DESIGN } from './design.ts';
import {
  contentOf,
  generatorReducer,
  type GeneratorState,
  INITIAL_STATE,
  isBlank,
} from './state.ts';

describe('generatorReducer', () => {
  it('switches type and keeps what was typed in each form', () => {
    let state = generatorReducer(INITIAL_STATE, {
      kind: 'update',
      type: 'url',
      patch: { url: 'a.com' },
    });
    state = generatorReducer(state, { kind: 'type', type: 'wifi' });
    state = generatorReducer(state, { kind: 'update', type: 'wifi', patch: { ssid: 'Home' } });
    state = generatorReducer(state, { kind: 'type', type: 'url' });
    expect(state.type).toBe('url');
    expect(state.url.url).toBe('a.com');
    expect(state.wifi).toMatchObject({ ssid: 'Home', security: 'WPA', hidden: false });
  });

  it('returns the same state when the type does not change', () => {
    expect(generatorReducer(INITIAL_STATE, { kind: 'type', type: 'url' })).toBe(INITIAL_STATE);
  });
});

describe('isBlank', () => {
  it('is true for untouched forms, whatever the Wi-Fi options', () => {
    expect(isBlank(INITIAL_STATE)).toBe(true);
    const wifi = { ...INITIAL_STATE, type: 'wifi' as const };
    expect(isBlank({ ...wifi, wifi: { ...wifi.wifi, security: 'nopass', hidden: true } })).toBe(
      true,
    );
    expect(isBlank({ ...wifi, wifi: { ...wifi.wifi, password: 'x' } })).toBe(false);
  });

  it('ignores whitespace', () => {
    expect(isBlank({ ...INITIAL_STATE, type: 'text', text: { text: '  \n' } })).toBe(true);
  });
});

describe('contentOf', () => {
  it('maps each form to engine content', () => {
    expect(contentOf({ ...INITIAL_STATE, url: { url: 'x.com' } })).toEqual({
      type: 'url',
      url: 'x.com',
    });
    expect(contentOf({ ...INITIAL_STATE, type: 'text', text: { text: 'hi' } })).toEqual({
      type: 'text',
      text: 'hi',
    });
    expect(contentOf({ ...INITIAL_STATE, type: 'wifi' })).toEqual({
      type: 'wifi',
      ssid: '',
      password: '',
      security: 'WPA',
      hidden: false,
    });
  });

  it('turns the contact form into a vCard with phones and address', () => {
    const state = {
      ...INITIAL_STATE,
      type: 'vcard' as const,
      vcard: {
        ...INITIAL_STATE.vcard,
        firstName: 'Sara',
        mobile: '06',
        workPhone: '01',
        city: 'Lyon',
      },
    };
    expect(contentOf(state)).toMatchObject({
      type: 'vcard',
      firstName: 'Sara',
      phones: [
        { type: 'cell', number: '06' },
        { type: 'work', number: '01' },
      ],
      address: { city: 'Lyon' },
    });
  });
});

describe('new content types', () => {
  it('maps each form to engine content', () => {
    const state = {
      ...INITIAL_STATE,
      email: { to: 'a@b.co', subject: 'Hi', body: '' },
      whatsapp: { number: '+33 6', message: 'x' },
      location: { query: 'Paris', format: 'geo' as const },
    };
    expect(contentOf({ ...state, type: 'email' })).toEqual({
      type: 'email',
      to: 'a@b.co',
      subject: 'Hi',
      body: '',
    });
    expect(contentOf({ ...state, type: 'whatsapp' })).toMatchObject({
      type: 'whatsapp',
      number: '+33 6',
    });
    expect(contentOf({ ...state, type: 'location' })).toEqual({
      type: 'location',
      query: 'Paris',
      format: 'geo',
    });
    expect(contentOf({ ...state, type: 'phone' })).toEqual({ type: 'phone', number: '' });
    expect(contentOf({ ...state, type: 'sms' })).toEqual({ type: 'sms', number: '', message: '' });
    expect(contentOf({ ...state, type: 'event' })).toMatchObject({ type: 'event', allDay: false });
  });

  it('ignores options when deciding whether a form is blank', () => {
    expect(isBlank({ ...INITIAL_STATE, type: 'location' })).toBe(true);
    expect(
      isBlank({ ...INITIAL_STATE, type: 'event', event: { ...INITIAL_STATE.event, allDay: true } }),
    ).toBe(true);
  });
});

describe('restore', () => {
  it('completes a state saved by an older version', () => {
    const {
      eyeInnerColor: _c,
      eyeInnerStyle: _s,
      gradient: _g,
      ...oldDesign
    } = {
      ...DEFAULT_DESIGN,
      eyeColor: '#a21caf',
      eyeStyle: 'circle' as const,
    };
    const { text: _text, ...oldForms } = INITIAL_STATE;
    const saved = { ...oldForms, type: 'url', design: oldDesign } as unknown as GeneratorState;
    const restored = generatorReducer(INITIAL_STATE, { kind: 'restore', state: saved });
    expect(restored.text).toEqual(INITIAL_STATE.text);
    expect(restored.design).toMatchObject({
      gradient: null,
      eyeInnerColor: '#a21caf',
      eyeInnerStyle: 'circle',
    });
  });
});
