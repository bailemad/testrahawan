import { EnvSettings } from '@/Config/env/envSettings';
import i18n from '@/Config/Locale/i18n';
import {
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBContainer,
  MDBCardLink,
} from 'mdb5-design-system';

export interface IAboutMainItemProps {
  children?: React.ReactNode;
  env: EnvSettings;
}
export const AboutMainItem: React.FC<IAboutMainItemProps> = () => {
  return (
    <>
      <MDBContainer className="d-flex">
        <MDBRow className="g-2">
          <MDBCol>
            <div className="p-3">
              <div className="flex-shrink-0">
                <div className="bg-image hover-overlay">
                  <img
                    src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_465/v1603308507/assets/f6/0c9607-ae68-43d5-9e88-79f3011d88ee/original/Sustainability.jpg"
                    className="img-fluid rounded shadow-3"
                    alt="..."
                  />

                  <a href="#!">
                    <div
                      className="mask overlay"
                      style={{ backgroundColor: 'rgba(57, 192, 237, 0.2)' }}
                    ></div>
                  </a>
                </div>
              </div>
            </div>
          </MDBCol>
          <MDBCol>
            <div className="p-3">
              <div className="flex-grow-1">
                <MDBCard style={{ width: '23rem' }} shadow="4">
                  <MDBCardBody>
                    <MDBCardTitle className="fw-bold">
                      {i18n.t('pages|aboutuspage|strategy-title')}
                    </MDBCardTitle>
                    <MDBCardText>
                      {i18n.t('pages|aboutuspage|strategy-text')}
                    </MDBCardText>
                    <MDBCardLink href="#">
                      {i18n.t('pages|aboutuspage|read-more')}
                    </MDBCardLink>
                  </MDBCardBody>
                </MDBCard>
              </div>
            </div>
          </MDBCol>
        </MDBRow>
      </MDBContainer>
      <MDBContainer className="d-flex">
        <MDBRow className="g-2">
          <MDBCol>
            <div className="p-3">
              <div className="flex-shrink-0">
                <div className="bg-image hover-overlay">
                  <img
                    src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_465/v1603308507/assets/f6/0c9607-ae68-43d5-9e88-79f3011d88ee/original/Sustainability.jpg"
                    className="img-fluid rounded shadow-3"
                    alt="..."
                  />

                  <a href="#!">
                    <div
                      className="mask overlay"
                      style={{ backgroundColor: 'rgba(57, 192, 237, 0.2)' }}
                    ></div>
                  </a>
                </div>
              </div>
            </div>
          </MDBCol>
          <MDBCol>
            <div className="p-3">
              <div className="flex-grow-1">
                <MDBCard style={{ width: '23rem' }} shadow="4">
                  <MDBCardBody>
                    <MDBCardTitle className="fw-bold">
                      {i18n.t('pages|aboutuspage|task-title')}
                    </MDBCardTitle>
                    <MDBCardText>
                      {i18n.t('pages|aboutuspage|task-text')}
                    </MDBCardText>
                    <MDBCardLink href="#">
                      {i18n.t('pages|aboutuspage|read-more')}
                    </MDBCardLink>
                  </MDBCardBody>
                </MDBCard>
              </div>
            </div>
          </MDBCol>
        </MDBRow>
      </MDBContainer>
      <MDBContainer className="d-flex">
        <MDBRow className="g-2">
          <MDBCol>
            <div className="p-3">
              <div className="flex-shrink-0">
                <div className="bg-image hover-overlay">
                  <img
                    src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_465/v1603308507/assets/f6/0c9607-ae68-43d5-9e88-79f3011d88ee/original/Sustainability.jpg"
                    className="img-fluid rounded shadow-3"
                    alt="..."
                  />

                  <a href="#!">
                    <div
                      className="mask overlay"
                      style={{ backgroundColor: 'rgba(57, 192, 237, 0.2)' }}
                    ></div>
                  </a>
                </div>
              </div>
            </div>
          </MDBCol>
          <MDBCol>
            <div className="p-3">
              <div className="flex-grow-1">
                <MDBCard style={{ width: '23rem' }} shadow="4">
                  <MDBCardBody>
                    <MDBCardTitle className="fw-bold">
                      {i18n.t('pages|aboutuspage|value-title')}
                    </MDBCardTitle>
                    <MDBCardText>
                      {i18n.t('pages|aboutuspage|value-text')}
                    </MDBCardText>
                    <MDBCardLink href="#">
                      {i18n.t('pages|aboutuspage|read-more')}
                    </MDBCardLink>
                  </MDBCardBody>
                </MDBCard>
              </div>
            </div>
          </MDBCol>
        </MDBRow>
      </MDBContainer>
      <MDBContainer className="d-flex">
        <MDBRow className="g-2">
          <MDBCol>
            <div className="p-3">
              <div className="flex-shrink-0">
                <div className="bg-image hover-overlay">
                  <img
                    src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_465/v1603308507/assets/f6/0c9607-ae68-43d5-9e88-79f3011d88ee/original/Sustainability.jpg"
                    className="img-fluid rounded shadow-3"
                    alt="..."
                  />

                  <a href="#!">
                    <div
                      className="mask overlay"
                      style={{ backgroundColor: 'rgba(57, 192, 237, 0.2)' }}
                    ></div>
                  </a>
                </div>
              </div>
            </div>
          </MDBCol>
          <MDBCol>
            <div className="p-3">
              <div className="flex-grow-1">
                <MDBCard style={{ width: '23rem' }} shadow="4">
                  <MDBCardBody>
                    <MDBCardTitle className="fw-bold">
                      {i18n.t('pages|aboutuspage|credibility-title')}
                    </MDBCardTitle>
                    <MDBCardText>
                      {i18n.t('pages|aboutuspage|credibility-text')}
                    </MDBCardText>
                    <MDBCardLink href="#">
                      {i18n.t('pages|aboutuspage|read-more')}
                    </MDBCardLink>
                  </MDBCardBody>
                </MDBCard>
              </div>
            </div>
          </MDBCol>
        </MDBRow>
      </MDBContainer>
      <MDBContainer className="d-flex">
        <MDBRow className="g-2">
          <MDBCol>
            <div className="p-3">
              <div className="flex-shrink-0">
                <div className="bg-image hover-overlay">
                  <img
                    src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_465/v1603308507/assets/f6/0c9607-ae68-43d5-9e88-79f3011d88ee/original/Sustainability.jpg"
                    className="img-fluid rounded shadow-3"
                    alt="..."
                  />

                  <a href="#!">
                    <div
                      className="mask overlay"
                      style={{ backgroundColor: 'rgba(57, 192, 237, 0.2)' }}
                    ></div>
                  </a>
                </div>
              </div>
            </div>
          </MDBCol>
          <MDBCol>
            <div className="p-3">
              <div className="flex-grow-1">
                <MDBCard style={{ width: '23rem' }} shadow="4">
                  <MDBCardBody>
                    <MDBCardTitle className="fw-bold">
                      {i18n.t('pages|aboutuspage|innovation-title')}
                    </MDBCardTitle>
                    <MDBCardText>
                      {i18n.t('pages|aboutuspage|innovation-text')}
                    </MDBCardText>
                    <MDBCardLink href="#">
                      {i18n.t('pages|aboutuspage|read-more')}
                    </MDBCardLink>
                  </MDBCardBody>
                </MDBCard>
              </div>
            </div>
          </MDBCol>
        </MDBRow>
      </MDBContainer>
      <MDBContainer className="d-flex">
        <MDBRow className="g-2">
          <MDBCol>
            <div className="p-3">
              <div className="flex-shrink-0">
                <div className="bg-image hover-overlay">
                  <img
                    src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_465/v1603308507/assets/f6/0c9607-ae68-43d5-9e88-79f3011d88ee/original/Sustainability.jpg"
                    className="img-fluid rounded shadow-3"
                    alt="..."
                  />

                  <a href="#!">
                    <div
                      className="mask overlay"
                      style={{ backgroundColor: 'rgba(57, 192, 237, 0.2)' }}
                    ></div>
                  </a>
                </div>
              </div>
            </div>
          </MDBCol>
          <MDBCol>
            <div className="p-3">
              <div className="flex-grow-1">
                <MDBCard style={{ width: '23rem' }} shadow="4">
                  <MDBCardBody>
                    <MDBCardTitle className="fw-bold">
                      {i18n.t('pages|aboutuspage|transparency-title')}
                    </MDBCardTitle>
                    <MDBCardText>
                      {i18n.t('pages|aboutuspage|transparency-text')}
                    </MDBCardText>
                    <MDBCardLink href="#">
                      {i18n.t('pages|aboutuspage|read-more')}
                    </MDBCardLink>
                  </MDBCardBody>
                </MDBCard>
              </div>
            </div>
          </MDBCol>
        </MDBRow>
      </MDBContainer>
      <MDBContainer className="d-flex">
        <MDBRow className="g-2">
          <MDBCol>
            <div className="p-3">
              <div className="flex-shrink-0">
                <div className="bg-image hover-overlay">
                  <img
                    src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_465/v1603308507/assets/f6/0c9607-ae68-43d5-9e88-79f3011d88ee/original/Sustainability.jpg"
                    className="img-fluid rounded shadow-3"
                    alt="..."
                  />

                  <a href="#!">
                    <div
                      className="mask overlay"
                      style={{ backgroundColor: 'rgba(57, 192, 237, 0.2)' }}
                    ></div>
                  </a>
                </div>
              </div>
            </div>
          </MDBCol>
          <MDBCol>
            <div className="p-3">
              <div className="flex-grow-1">
                <MDBCard style={{ width: '23rem' }} shadow="4">
                  <MDBCardBody>
                    <MDBCardTitle className="fw-bold">
                      {i18n.t('pages|aboutuspage|why-title')}
                    </MDBCardTitle>
                    <MDBCardText>
                      {i18n.t('pages|aboutuspage|why-text')}
                    </MDBCardText>
                    <MDBCardLink href="#">
                      {i18n.t('pages|aboutuspage|read-more')}
                    </MDBCardLink>
                  </MDBCardBody>
                </MDBCard>
              </div>
            </div>
          </MDBCol>
        </MDBRow>
      </MDBContainer>
    </>
  );
};
