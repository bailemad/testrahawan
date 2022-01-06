import i18n from '@/Config/Locale/i18n';
import { fixLangPagePath, getHomeLink, slugify } from '@/Utils/Function';
import { MDBNavbarBrand } from 'mdb5-design-system';
import { Link, NavLink } from 'react-router-dom';
// import { PageLink } from './pageLink';
export const LoginView = () => {
  return (
    <>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M17.5 6.5c0 3-2.5 5.5-5.5 5.5S6.5 9.5 6.5 6.5 9 1 12 1s5.5 2.5 5.5 5.5zm-3 0C14.5 5.1 13.4 4 12 4S9.5 5.1 9.5 6.5 10.6 9 12 9s2.5-1.1 2.5-2.5zM3 20c0-3.3 2.7-6 6-6h6c3.3 0 6 2.7 6 6v3h-3v-3c0-1.7-1.4-3-3-3H9c-1.6 0-3 1.3-3 3v3H3v-3z"
          fill="currentColor"
        ></path>
      </svg>
      <Link to={fixLangPagePath(i18n.language, i18n.t('routes|login|path'))}>
        <span className="d-md-inline-flex p-2 m-1">
          {i18n.t('routes|login|title')}
        </span>
      </Link>
    </>
    // <MDBNavbarBrand>
    //   {

    //   }

    // </MDBNavbarBrand>
  );
};
