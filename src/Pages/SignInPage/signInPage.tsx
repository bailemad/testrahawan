import React from 'react';
import { Login } from '@/Components/AuthContainer';
import i18n from '@/Config/Locale/i18n';
import { IPageProps } from '@/Interfaces/page';
import { PageMetadata } from '../pageMetadata';
import { LoginFormik } from '@/Components/AuthContainer/loginFormik';

export const SignInPage: React.FC<IPageProps> = ({ env }) => {
  return (
    <>
      <PageMetadata
        seoTitle={i18n.t('pages|startpage|seo_title')}
        seoDescription={i18n.t('pages|startpage|seo_description')}
        seoImageUrl=""
        seoKeywords=""
        robotsFollow={true}
        robotsIndex={true}
        lang={i18n.languages[0]}
        canonicalUrl={`${env.CANONICAL_URL}/${i18n.languages[0]}/`}
        socialMeta={{
          socialDescription: i18n.t('pages|startpage|social_meta_description'),
          socialTitle: i18n.t('pages|startpage|social_meta_title'),
          socialUrl: `${env.CANONICAL_URL}/${i18n.languages[0]}/`,
        }}
      />
      <LoginFormik />
    </>
  );
};
