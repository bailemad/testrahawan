import React from 'react';
// import {
//   MDBCard,
//   MDBCardBody,
//   MDBCardText,
//   MDBCardTitle,
// } from 'mdb5-design-system';
import { SettingsContext } from '../SettingsProvider/settingsProvider';

export interface INoJavaScriptWarningProps {
  text: string;
}

export const NoJavaScriptWarning: React.FC<INoJavaScriptWarningProps> = (
  props,
) => (
  <noscript>
    {/* <MDBCard style={{ width: '18rem' }}>
      <MDBCardBody>
        <MDBCardTitle>Special title treatment</MDBCardTitle>
        <MDBCardText>
          <SettingsContext.Consumer>
            {({ noScriptContent }) => ({ noScriptContent })}
          </SettingsContext.Consumer>
        </MDBCardText>
      </MDBCardBody>
    </MDBCard> */}
  </noscript>
);
