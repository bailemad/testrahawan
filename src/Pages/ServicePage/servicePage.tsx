import React from 'react';
import { IPageProps } from '@/Interfaces/page';
import { PageMetadata } from '../pageMetadata';

import i18n from '@/Config/Locale/i18n';
import { OurServiceItem, OurServiceText } from '@/Components/OurService';

export const ServicePage: React.FC<IPageProps> = ({ env }) => {
  return (
    <>
      <PageMetadata
        seoTitle={i18n.t('pages|aboutpage|seo_title')}
        seoDescription={i18n.t('pages|aboutpage|seo_description')}
        seoImageUrl=""
        seoKeywords=""
        robotsFollow={true}
        robotsIndex={true}
        lang={i18n.languages[0]}
        canonicalUrl={`${env.CANONICAL_URL}/${i18n.languages[0]}/`}
        socialMeta={{
          socialDescription: i18n.t('pages|aboutpage|social_meta_description'),
          socialTitle: i18n.t('pages|aboutpage|social_meta_title'),
          socialUrl: `${env.CANONICAL_URL}/${i18n.languages[0]}/`,
        }}
      />
      <OurServiceText env={env} />
      <OurServiceItem env={env} />
    </>
  );
};
