import { EnvSettings } from '@/Config/env/envSettings';
import i18n from '@/Config/Locale/i18n';

export interface IVisionTextProps {
  children?: React.ReactNode;
  env: EnvSettings;
}
export const VisionText: React.FC<IVisionTextProps> = () => {
  return (
    <div
      className="p-5 text-center bg-image"
      style={{
        backgroundImage:
          "url('https://www.uber-assets.com/image/upload/v1580973966/assets/69/332669-395a-45e6-b06b-e30217968315/original/LandOLake.jpg')",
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
