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

export interface IOurServiceItemProps {
  children?: React.ReactNode;
  env: EnvSettings;
}
export const OurServiceItem: React.FC<IOurServiceItemProps> = () => {
  return (
    <>
      <MDBContainer>
        <MDBRow className="g-2">
          <MDBCol size="6">
            <div className="p-3">
              <figure className="figure" style={{ maxWidth: '27rem' }}>
                <img
                  src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_465/v1595448998/assets/8b/7bc009-5429-4e93-9d8e-b6eb1be366b3/original/Uber-Transit.jpg"
                  className="figure-img img-fluid rounded shadow-3 mb-3"
                  alt="..."
                />
                <figcaption className="figure-caption">
                  <h2 className="card-title fs-3 ">
                    {i18n.t('pages|servicepage|possibility-title')}
                  </h2>
                  <p className="card-text lh-base">
                    {i18n.t('pages|servicepage|possibility-text')}
                  </p>
                  <a href="#" className="card-link">
                    {i18n.t('pages|servicepage|read-more')}
                  </a>
                </figcaption>
              </figure>
            </div>
          </MDBCol>
          <MDBCol size="6">
            <div className="p-3">
              <figure className="figure" style={{ maxWidth: '27rem' }}>
                <img
                  src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_465/v1597153358/assets/68/c3881a-6831-42df-b4a6-840691154ddf/original/UberIM_009879-large-1-3_2.jpg"
                  className="figure-img img-fluid rounded shadow-3 mb-3"
                  alt="..."
                />
                <figcaption className="figure-caption">
                  <h2 className="card-title fs-3 ">
                    {i18n.t('pages|servicepage|downloadapp-title')}
                  </h2>
                  <p className="card-text lh-base">
                    {i18n.t('pages|servicepage|downloadapp-text')}
                  </p>
                  <a href="#" className="card-link">
                    {i18n.t('pages|servicepage|read-more')}
                  </a>
                </figcaption>
              </figure>
            </div>
          </MDBCol>
          <MDBCol size="6">
            <div className="p-3">
              <figure className="figure" style={{ maxWidth: '27rem' }}>
                <img
                  src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_465/v1597153358/assets/68/c3881a-6831-42df-b4a6-840691154ddf/original/UberIM_009879-large-1-3_2.jpg"
                  className="figure-img img-fluid rounded shadow-3 mb-3"
                  alt="..."
                />
                <figcaption className="figure-caption">
                  <h2 className="card-title fs-3 ">
                    {i18n.t('pages|servicepage|continuous-title')}
                  </h2>
                  <p className="card-text lh-base">
                    {i18n.t('pages|servicepage|continuous-text')}
                  </p>
                  <a href="#" className="card-link">
                    {i18n.t('pages|servicepage|read-more')}
                  </a>
                </figcaption>
              </figure>
            </div>
          </MDBCol>
          <MDBCol size="6">
            <div className="p-3">
              <figure className="figure" style={{ maxWidth: '27rem' }}>
                <img
                  src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_465/v1597153358/assets/68/c3881a-6831-42df-b4a6-840691154ddf/original/UberIM_009879-large-1-3_2.jpg"
                  className="figure-img img-fluid rounded shadow-3 mb-3"
                  alt="..."
                />
                <figcaption className="figure-caption">
                  <h2 className="card-title fs-3 ">
                    {i18n.t('pages|servicepage|rahawanvip-title')}
                  </h2>
                  <p className="card-text lh-base">
                    {i18n.t('pages|servicepage|rahawanvip-text')}
                  </p>
                  <a href="#" className="card-link">
                    {i18n.t('pages|servicepage|read-more')}
                  </a>
                </figcaption>
              </figure>
            </div>
          </MDBCol>
          <MDBCol size="6">
            <div className="p-3">
              <figure className="figure" style={{ maxWidth: '27rem' }}>
                <img
                  src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_465/v1597153358/assets/68/c3881a-6831-42df-b4a6-840691154ddf/original/UberIM_009879-large-1-3_2.jpg"
                  className="figure-img img-fluid rounded shadow-3 mb-3"
                  alt="..."
                />
                <figcaption className="figure-caption">
                  <h2 className="card-title fs-3 ">
                    {i18n.t('pages|servicepage|rahawanroutine-title')}
                  </h2>
                  <p className="card-text lh-base">
                    {i18n.t('pages|servicepage|rahawanroutine-text')}
                  </p>
                  <a href="#" className="card-link">
                    {i18n.t('pages|servicepage|read-more')}
                  </a>
                </figcaption>
              </figure>
            </div>
          </MDBCol>
          <MDBCol size="6">
            <div className="p-3">
              <figure className="figure" style={{ maxWidth: '27rem' }}>
                <img
                  src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_465/v1597153358/assets/68/c3881a-6831-42df-b4a6-840691154ddf/original/UberIM_009879-large-1-3_2.jpg"
                  className="figure-img img-fluid rounded shadow-3 mb-3"
                  alt="..."
                />
                <figcaption className="figure-caption">
                  <h2 className="card-title fs-3 ">
                    {i18n.t('pages|servicepage|advantages-title')}
                  </h2>
                  <p className="card-text lh-base">
                    {i18n.t('pages|servicepage|advantages-text')}
                  </p>
                  <a href="#" className="card-link">
                    {i18n.t('pages|servicepage|read-more')}
                  </a>
                </figcaption>
              </figure>
            </div>
          </MDBCol>
          <MDBCol size="6">
            <div className="p-3">
              <figure className="figure" style={{ maxWidth: '27rem' }}>
                <img
                  src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_465/v1597153358/assets/68/c3881a-6831-42df-b4a6-840691154ddf/original/UberIM_009879-large-1-3_2.jpg"
                  className="figure-img img-fluid rounded shadow-3 mb-3"
                  alt="..."
                />
                <figcaption className="figure-caption">
                  <h2 className="card-title fs-3 ">
                    {i18n.t('pages|servicepage|rahawanfemale-title')}
                  </h2>
                  <p className="card-text lh-base">
                    {i18n.t('pages|servicepage|rahawanfemale-text')}
                  </p>
                  <a href="#" className="card-link">
                    {i18n.t('pages|servicepage|read-more')}
                  </a>
                </figcaption>
              </figure>
            </div>
          </MDBCol>
        </MDBRow>
      </MDBContainer>
    </>
  );
};
