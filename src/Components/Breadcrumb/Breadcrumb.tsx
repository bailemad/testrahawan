import React from 'react';
import { Link } from 'react-router-dom';
// import {
//   MDBBreadcrumb,
//   MDBBreadcrumbItem,
//   MDBContainer,
// } from 'mdb5-design-system';
import { IBreadcrumbProps } from '@/Interfaces/breadcrumb';
import i18n from '@/Config/Locale/i18n';

//let moment = require('moment');

const hasWindow = typeof window !== 'undefined';

export const Breadcrumb: React.FC<IBreadcrumbProps> = (props) => {
  return (
    <div></div>
    // <MDBContainer fluid>
    //   <MDBBreadcrumb>
    //     <MDBBreadcrumbItem>
    //       <Link to={`/${i18n.languages[0]}`}>{i18n.t('common|home-text')}</Link>
    //     </MDBBreadcrumbItem>
    //     <MDBBreadcrumbItem>
    //       <a href="#">Library</a>
    //     </MDBBreadcrumbItem>
    //     <MDBBreadcrumbItem active>
    //       <a href="#">Data</a>
    //     </MDBBreadcrumbItem>
    //   </MDBBreadcrumb>
    // </MDBContainer>
  );
};
