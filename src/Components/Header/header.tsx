import React, { useState } from 'react';
import {
  MDBNavbar,
  MDBContainer,
  MDBNavbarToggler,
  MDBIcon,
  MDBNavbarNav,
  MDBNavbarItem,
  MDBNavbarLink,
  MDBDropdown,
  MDBDropdownToggle,
  MDBDropdownMenu,
  MDBDropdownItem,
  MDBDropdownLink,
  MDBCollapse,
  MDBNavbarBrand,
  MDBBtn,
  MDBCol,
} from 'mdb5-design-system';

//import i18n from 'i18n';
import { IHeaderProps } from '@/Interfaces/page';
import { AppLanguage } from '@/Config/Locale';
import i18n from '@/Config/Locale/i18n';
import {
  LangSwitch,
  LoginView,
  LogoutView,
  LogoView,
  SignUpView,
} from '@/Views';
import { useSigninCheck } from 'reactfire';
import { UserDetails } from '../AuthContainer/userDetails';
import { Link } from 'react-router-dom';
import { fixLangPagePath } from '@/Utils/Function';

export const Header: React.FC<IHeaderProps> = ({ env, activeLink }) => {
  const [showNavText, setShowNavText] = useState(false);
  const { data: signinResult } = useSigninCheck();
  const [showNavNoToggler, setShowNavNoToggler] = useState(false);
  const [showBasic, setShowBasic] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [focusTrap, setFocusTrap] = useState(false);
  const menu = [
    {
      key: 'about_project',
      title: i18n.t('common|logo-title'),
      path: `/${i18n.languages[0]}`,
    },
    {
      key: 'contact_us',
      title: i18n.t('common|menu'),
      path: '#',
    },
  ];

  return (
    <header>
      <MDBNavbar expand="lg" style={{ color: '#fff', backgroundColor: '#000' }}>
        <MDBContainer fluid>
          <MDBNavbarToggler
            type="button"
            data-target="#navbarTogglerDemo01"
            aria-controls="navbarTogglerDemo01"
            aria-expanded="false"
            aria-label="Toggle navigation"
            onClick={() => setShowNavNoToggler(!showNavNoToggler)}
            style={{ color: '#fff', backgroundColor: '#000' }}
          >
            <MDBIcon icon="bars" fas />
          </MDBNavbarToggler>
          <MDBCollapse
            navbar
            show={showNavNoToggler}
            style={{ height: 'auto' }}
          >
            <LogoView />
            <MDBNavbarNav className="mr-auto mb-2 mb-lg-0">
              <MDBNavbarItem>
                <MDBDropdown group>
                  <MDBDropdownToggle
                    tag="a"
                    className="text-light"
                    color="dark"
                    style={{ cursor: 'pointer' }}
                  >
                    {i18n.t('common|company')}
                  </MDBDropdownToggle>
                  <MDBDropdownMenu>
                    <MDBDropdownItem>
                      <Link
                        to={fixLangPagePath(
                          i18n.language,
                          i18n.t('routes|about-us|path'),
                        )}
                        className="dropdown-item"
                      >
                        {i18n.t('routes|about-us|title')}
                      </Link>
                    </MDBDropdownItem>
                    <MDBDropdownItem>
                      <Link
                        to={fixLangPagePath(
                          i18n.language,
                          i18n.t('routes|vision|path'),
                        )}
                        className="dropdown-item"
                      >
                        {i18n.t('routes|vision|title')}
                      </Link>
                    </MDBDropdownItem>
                    <MDBDropdownItem>
                      <Link
                        to={fixLangPagePath(
                          i18n.language,
                          i18n.t('routes|service|path'),
                        )}
                        className="dropdown-item"
                      >
                        {i18n.t('routes|service|title')}
                      </Link>
                    </MDBDropdownItem>
                    <MDBDropdownItem>
                      <Link
                        to={fixLangPagePath(
                          i18n.language,
                          i18n.t('routes|join-us|path'),
                        )}
                        className="dropdown-item"
                      >
                        {i18n.t('routes|join-us|title')}
                      </Link>
                    </MDBDropdownItem>
                  </MDBDropdownMenu>
                </MDBDropdown>
              </MDBNavbarItem>
            </MDBNavbarNav>

            <div
              className="d-flex align-items-center input-group-text w-auto"
              style={{ color: '#fff', border: '0' }}
            >
              <LangSwitch />
              {signinResult?.signedIn ? (
                <>
                  <UserDetails user={signinResult?.user} />
                  <LogoutView />
                </>
              ) : (
                <>
                  <LoginView />
                  <SignUpView />
                </>
              )}
            </div>
          </MDBCollapse>
        </MDBContainer>
      </MDBNavbar>
    </header>
  );
};
