import React, { useEffect } from 'react';
import i18n from '@/Services/i18Intl';
import { useState } from 'react';

export interface ITransContext {
  localLang: string;
  handleChange(event: React.ChangeEvent<HTMLInputElement>): void;
}

export interface ITransContextProps {
  initalLocal: string;
}

export const Context = React.createContext<ITransContext>({
  localLang: '',
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  handleChange() {},
});
