import { AppLanguage } from '@/Config/Locale';
import i18n from '@/Config/Locale/i18n';
import React from 'react';
import { withTranslation, WithTranslation } from 'react-i18next';

interface IProps extends WithTranslation {}

class LanguageSelector extends React.Component<IProps> {
  handleClick() {
    const switchToLang =
      i18n.language === AppLanguage.English
        ? AppLanguage.Sweeden
        : AppLanguage.Arabic;
    i18n.changeLanguage(switchToLang);
  }

  render() {
    return (
      <div>
        <div className="lang-select">
          <button onClick={this.handleClick} className="text-7">
            {i18n.t('common|language')}
          </button>
        </div>
      </div>
    );
  }
}

export default withTranslation()(LanguageSelector);
