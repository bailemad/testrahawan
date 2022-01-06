import { EnvSettings } from '@/Config/env/envSettings';
import i18n from '@/Config/Locale/i18n';

export interface IAboutMainTextProps {
  children?: React.ReactNode;
  env: EnvSettings;
}
export const AboutMainText: React.FC<IAboutMainTextProps> = () => {
  return (
    <div
      className="p-5 text-center bg-image"
      style={{
        backgroundImage:
          "url('https://www.uber-assets.com/image/upload/v1555699210/assets/63/cdb12d-a0cd-49fa-a6c0-6184a84d99ea/original/About_us_600.jpg')",
        height: 425,
      }}
    >
      <div className="mask">
        <div className="d-flex justify-content-start align-items-center h-100 ps-3">
          <div className="text-start ps-5 text-light">
            <h1 className="mb-3 fw-bolder fs-1">
              {i18n.t('pages|aboutuspage|heading')}
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};
