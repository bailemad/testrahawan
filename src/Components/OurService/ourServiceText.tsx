import { EnvSettings } from '@/Config/env/envSettings';
import i18n from '@/Config/Locale/i18n';

export interface IOurServiceTextProps {
  children?: React.ReactNode;
  env: EnvSettings;
}
export const OurServiceText: React.FC<IOurServiceTextProps> = () => {
  return (
    <div
      className="p-5 text-center bg-image"
      style={{
        backgroundImage:
          "url('https://www.uber-assets.com/image/upload/v1625031187/assets/f9/098c55-607d-4c40-af91-3e706b0e5d4e/original/Screen-Shot-2021-06-30-at-3.29.51-pm.png')",
        height: 620,
      }}
    >
      <div className="mask">
        <div className="d-flex justify-content-center align-items-end h-100 ps-3">
          <div className="text-white">
            <h1 className="mb-3 fw-bolder fs-1">
              {i18n.t('pages|servicepage|heading')}
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};
