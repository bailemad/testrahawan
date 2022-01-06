// import { MDBContainer } from 'mdb5-design-system';
import React from 'react';
import { ErrorBoundaryProps } from './ErrorBoundary';

export const ProductionBoundary: React.FC<ErrorBoundaryProps> = () => {
  // return <MDBContainer>Whoops! Något har gått fel.</MDBContainer>;
  return <div>its</div>;
};
