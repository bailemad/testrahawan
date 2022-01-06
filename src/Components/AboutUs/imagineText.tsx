import { EnvSettings } from '@/Config/env/envSettings';
import i18n from '@/Config/Locale/i18n';
import { MDBContainer, MDBRow, MDBCol, MDBBtn } from 'mdb5-design-system';

export interface AboutImagineTextProps {
  children?: React.ReactNode;
  env: EnvSettings;
}
export const AboutImagineText: React.FC<AboutImagineTextProps> = () => {
  return (
    <div
      className="p-5 text-center bg-image"
      style={{
        height: 310,
        backgroundColor: '#f6f6f6',
      }}
    >
      <div className="mask">
        <MDBContainer className="px-4">
          <MDBRow className="gx-5">
            <MDBCol>
              <div className="p-3 ">
                <div className="text-start ps-3">
                  <h1 className="mb-3">
                    {i18n.t('pages|aboutuspage|reimagine-text')}
                  </h1>
                  <MDBBtn className="mx-2 btn-lg" color="dark">
                    {i18n.t('pages|aboutuspage|reimagine-btn')}
                  </MDBBtn>
                </div>
              </div>
            </MDBCol>
            <MDBCol>
              <div className="p-3">
                <img
                  src="https://www.uber-assets.com/image/upload/q_auto:eco,c_fill,w_718,h_478/v1555543261/assets/cb/bed1c3-cb3e-4a20-9790-df8c8a2951fc/original/globe_background-01.svg"
                  alt="globe"
                  role="presentation"
                />
              </div>
            </MDBCol>
          </MDBRow>
        </MDBContainer>
      </div>
    </div>
  );
};
