import React, { useState } from 'react';
import {
  MDBBtn,
  MDBCol,
  MDBContainer,
  MDBFooter,
  MDBIcon,
  MDBRow,
} from 'mdb5-design-system';
import i18n from '@/Config/Locale/i18n';
import { LogoView } from '@/Views';
import { NavLink } from 'react-router-dom';

export interface IFooterProps {
  onToTopButtonPushed?: () => void;
}

export const Footer: React.FC<IFooterProps> = () => {
  const [shouldComponentUpdate, setShouldComponentUpdate] = useState(false);
  const [count, setCount] = useState(0);
  const onChange = () => {
    setCount((prevState) => prevState + 1);
  };

  return (
    // <div className="container mt">
    //   <p>{i18n.t('common|language')}</p>
    //   <button onClick={onChange}>{i18n.t('common|language')}</button>
    //   <p>{i18n.t('common|language')}</p>
    // </div>
    <MDBFooter
      className="text-white text-center text-lg-left"
      style={{ color: '#fff', backgroundColor: '#000' }}
    >
      <MDBContainer className="p-2">
        <MDBRow>
          <MDBCol
            size="md"
            className="col-example d-flex justify-content-start"
          >
            <LogoView />
          </MDBCol>
          <MDBCol size="md" className="col-example"></MDBCol>
          <MDBCol size="md" className="col-example"></MDBCol>
        </MDBRow>
        <MDBRow>
          <MDBCol lg="3" md="6" className="mb-4 mb-md- text-start">
            <h5 className="text-uppercase mb-0">{i18n.t('common|logo')}</h5>

            <ul className="list-unstyled">
              <li>
                <NavLink to="/about" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
              <li>
                <NavLink to="/feature" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
              <li>
                <NavLink to="/service" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
              <li>
                <NavLink to="/join" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
            </ul>
          </MDBCol>
          <MDBCol lg="3" md="6" className="mb-4 mb-md-0 text-start">
            <h5 className="text-uppercase mb-0">{i18n.t('common|logo')}</h5>

            <ul className="list-unstyled">
              <li>
                <NavLink to="/about" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
              <li>
                <NavLink to="/feature" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
              <li>
                <NavLink to="/service" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
              <li>
                <NavLink to="/join" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
            </ul>
          </MDBCol>

          <MDBCol lg="3" md="6" className="mb-4 mb-md-0 text-start">
            <h5 className="text-uppercase mb-0">{i18n.t('common|logo')}</h5>

            <ul className="list-unstyled">
              <li>
                <NavLink to="/about" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
              <li>
                <NavLink to="/feature" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
              <li>
                <NavLink to="/service" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
              <li>
                <NavLink to="/join" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
            </ul>
          </MDBCol>
          <MDBCol lg="3" md="6" className="mb-4 mb-md-0 text-start">
            <h5 className="text-uppercase mb-0">{i18n.t('common|logo')}</h5>

            <ul className="list-unstyled">
              <li>
                <NavLink to="/about" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
              <li>
                <NavLink to="/feature" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
              <li>
                <NavLink to="/service" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
              <li>
                <NavLink to="/join" className="text-light">
                  {i18n.t('common|home-text')}
                </NavLink>
              </li>
            </ul>
          </MDBCol>
        </MDBRow>
        <MDBRow>
          <MDBCol md="4" className="col-example">
            <div className="d-flex justify-content-start py-1 align-items-start">
              <MDBBtn
                tag="a"
                color="dark"
                className="btn m-1"
                target="_blank"
                href="https://www.youtube.com/channel/UC5CF7mLQZhvx8O5GODZAhdA"
              >
                <MDBIcon fab icon="youtube" size="sm" />
              </MDBBtn>
              <MDBBtn
                tag="a"
                color="dark"
                className="btn m-1"
                target="_blank"
                href="https://www.facebook.com/mdbootstrap"
              >
                <MDBIcon fab icon="facebook-f" size="sm" />
              </MDBBtn>
              <MDBBtn
                tag="a"
                color="dark"
                className="btn m-1"
                target="_blank"
                href="https://twitter.com/MDBootstrap"
              >
                <MDBIcon fab icon="twitter" size="sm" />
              </MDBBtn>
              <MDBBtn
                tag="a"
                color="dark"
                className="btn m-1"
                target="_blank"
                href="https://twitter.com/MDBootstrap"
              >
                <MDBIcon fab icon="linkedin" size="sm" />
              </MDBBtn>
              <MDBBtn
                tag="a"
                color="dark"
                className="btn m-1"
                target="_blank"
                href="https://twitter.com/MDBootstrap"
              >
                <MDBIcon fab icon="instagram" size="sm" />
              </MDBBtn>
            </div>
          </MDBCol>
          <MDBCol md="8" className="col-example">
            <div className="d-flex justify-content-start justify-content-end">
              <a href="" className="btn">
                <img
                  src="https://d1a3f4spazzrp4.cloudfront.net/uber-com/1.3.8/d1a3f4spazzrp4.cloudfront.net/illustrations/app-store-google-4d63c31a3e.svg"
                  alt="Download the Uber app for Android"
                  className="img-fluid rounded"
                  role="presentation"
                  width="141px"
                  height="30px"
                  aria-hidden="true"
                  style={{ maxWidth: '24rem' }}
                />
              </a>
              <a href="" className="btn">
                <img
                  src="https://www.ubereats.com/_static/3f9ab08ae56699b0acdd1f3adb635d19.svg"
                  alt="Download the Uber app for Apple"
                  className="img-fluid rounded"
                  role="presentation"
                  width="141px"
                  height="30px"
                  aria-hidden="true"
                  style={{ maxWidth: '24rem' }}
                />
              </a>
            </div>
          </MDBCol>
        </MDBRow>
        <div className="d-flex justify-content-sm-start align-items-sm-start mb-3 ">
          <MDBBtn
            color="link"
            style={{ color: '#AFAFAF', fontSize: '0.6rem ​!important' }}
            size="sm"
            className="text-lowercase"
          >
            Link
          </MDBBtn>
          <MDBBtn
            color="link"
            style={{ color: '#AFAFAF', fontSize: '0.6rem ​!important' }}
            size="sm"
            className="text-lowercase"
          >
            Link
          </MDBBtn>
          <MDBBtn
            color="link"
            style={{ color: '#AFAFAF', fontSize: '0.6rem ​!important' }}
            size="sm"
            className="text-lowercase"
          >
            Link
          </MDBBtn>
        </div>
      </MDBContainer>
      <div
        className="text-center p-3 text-center"
        style={{ backgroundColor: 'rgba(51, 51, 51, 0.2)' }}
      >
        &copy; {new Date().getFullYear()}{' '}
        <a className="text-light" href="https://wiseideas.com/">
          Wise Ideas ltd
        </a>
      </div>
    </MDBFooter>
  );
};
