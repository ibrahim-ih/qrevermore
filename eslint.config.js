import { base } from '@qrevermore/config/eslint';
import { next } from '@qrevermore/config/eslint-next';

export default [
  {
    ignores: [
      '**/node_modules/',
      '**/.next/',
      '**/out/',
      '**/dist/',
      '**/coverage/',
      '**/next-env.d.ts',
    ],
  },
  ...base,
  ...next('apps/web'),
];
