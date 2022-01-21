import { EnvSettings } from '@/Config/env/envSettings';
import i18n from '@/Config/Locale/i18n';
import { fixLangPagePath } from '@/Utils/Function';
import { MDBContainer, MDBRow, MDBCol } from 'mdb5-design-system';
import { Link } from 'react-router-dom';

export interface INotFoundItemProps {
  children?: React.ReactNode;
  env: EnvSettings;
}
export const NotFoundItem: React.FC<INotFoundItemProps> = () => {
  return (
    <MDBContainer>
      <MDBRow className="mb-3 g-2">
        <MDBCol size="6" lg="6">
          <div className="main-container">
            <h1 className="text-1">
              {i18n.t('pages|redirect|pagenotfound_header')}
            </h1>
            <div className="content redirectpage__content">
              <span className="text-5">
                {i18n.t('pages|notfoundpage|body')}
              </span>

              <ul>
                <li>
                  <Link
                    className="text-4"
                    to={`/${fixLangPagePath(i18n.language, '')}`}
                  >
                    {i18n.t('pages|redirect|pagenotfound-link')}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </MDBCol>
        <MDBCol size="6" lg="6">
          <img
            src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_872/v1594147723/dotcom/page-not-found-desktop.jpg"
            className="figure-img img-fluid rounded shadow-3 mb-3"
            alt="..."
          />
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
};
