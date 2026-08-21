// Emotion Cache Provider wrapper (Standard LTR Layout)
import React from 'react';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';

const cacheLtr = createCache({
  key: 'muiltr',
});

export const RtlProvider = ({ children }) => {
  return <CacheProvider value={cacheLtr}>{children}</CacheProvider>;
};
