import { EnvSettings } from '@/Config/env/envSettings';
import { IRouterContext } from '@/Config/Routes/routerContext';

// export interface IPageProps {
//   name: string;
//   env: EnvSettings;
// }
export interface IPageProps extends IRouterContext {
  env: EnvSettings;
}

export interface IHeaderProps {
  activeLink?: string;
  env: EnvSettings;
}

export interface ISocialMetaTagsProps {
  socialMetaTags: ISocialMetaTags;
}

export interface ISocialMetaTags {
  socialTitle?: string | null;
  socialDescription?: string | null;
  socialImageUrl?: string | null;
  socialUrl?: string | null;
  SocialType?: string | 'website';
}

export type PageMetadataProps = {
  lang: string;
  seoTitle: string | null;
  seoDescription: string | null;
  seoKeywords: string | null;
  seoImageUrl: string | null;
  robotsIndex: boolean;
  robotsFollow: boolean;
  canonicalUrl?: string | null;
  socialMeta?: ISocialMetaTags | null;
};
