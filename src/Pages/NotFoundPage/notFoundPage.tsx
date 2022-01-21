import { NotFoundItem } from '@/Components/NotFound';
import i18n from '@/Config/Locale/i18n';
import { IPageProps } from '@/Interfaces/page';
import { Link } from 'react-router-dom';
import { PageMetadata } from '../pageMetadata';

// eslint-disable-next-line react/prop-types
export const NotFoundPage: React.FC<IPageProps> = ({ env, statusCode }) => {
  if (statusCode) {
    statusCode = 404;
  }

  return (
    <>
      <PageMetadata
        seoTitle={i18n.t('pages|notfoundpage|heading')}
        seoDescription={i18n.t('pages|notfoundpage|heading')}
        seoImageUrl=""
        seoKeywords=""
        robotsFollow={true}
        robotsIndex={true}
        lang={i18n.languages[0]}
      />
      <NotFoundItem env={env} />
    </>
  );
};
