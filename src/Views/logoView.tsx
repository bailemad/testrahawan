import { MDBNavbarBrand } from 'mdb5-design-system';

import { getHomeLink } from '@/Utils/Function';
import i18n from '@/Config/Locale/i18n';

export const LogoView = () => {
  return (
    <MDBNavbarBrand href={getHomeLink(i18n.language)}>
      {
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          className="d-block mx-auto"
          role="img"
          viewBox="0 0 24 24"
        >
          <title>{i18n.t('common|logo-title')}</title>
          <circle cx="12" cy="12" r="10" />
          <path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83m13.79-4l-5.74 9.94" />
        </svg>
      }
      <span>{i18n.t('common|logo')}</span>
    </MDBNavbarBrand>
  );
};
