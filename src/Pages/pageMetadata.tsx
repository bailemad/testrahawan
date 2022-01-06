import React from 'react';
import { PageMetadataProps } from '@/Interfaces/page';
import Helmet from 'react-helmet';
import { AppLanguage } from '@/Config/Locale';

export const PageMetadata: React.FC<PageMetadataProps> = (props) => {
  const {
    seoTitle,
    seoDescription,
    robotsFollow,
    robotsIndex,
    lang,
    canonicalUrl,
    socialMeta,
  } = props;

  const robots = [
    robotsFollow ? 'follow' : 'nofollow',
    robotsIndex ? 'index' : 'noindex',
  ];

  return (
    <Helmet htmlAttributes={{ lang }} title={seoTitle || 'Wise Ideas'}>
      {seoTitle && <title>{seoTitle}</title>}
      {seoDescription && <meta name="description" content={seoDescription} />}
      <meta name="robots" content={robots.join(',')} />
      {canonicalUrl && canonicalUrl.length > 0 && (
        <link rel="canonical" href={canonicalUrl} />
      )}
      {lang && lang == AppLanguage.Arabic && (
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap"
        />
      )}
      {socialMeta && (
        <meta property="og:type" content={socialMeta.SocialType || 'website'} />
      )}
      {socialMeta && <meta name="twitter:card" content="summary" />}
      {socialMeta && <meta name="twitter:site" content="@oppnadata_psi" />}
      {socialMeta && socialMeta.socialTitle && (
        <meta property="og:title" content={socialMeta.socialTitle || ''} />
      )}
      {socialMeta && socialMeta.socialDescription && (
        <meta
          property="og:description"
          content={socialMeta.socialDescription || ''}
        />
      )}
      {socialMeta && socialMeta.socialUrl && (
        <meta property="og:url" content={socialMeta.socialUrl || ''} />
      )}
      {socialMeta && socialMeta.socialImageUrl && (
        <meta property="og:image" content={socialMeta.socialImageUrl || ''} />
      )}
    </Helmet>
  );
};
