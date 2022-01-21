//import i18n from '@/Services/i18Intl';
import { IRoute } from '@/Interfaces/route';
import { AboutPage } from '@/Pages/AboutPage';
import { ForgetPage } from '@/Pages/ForgetPage';
import { NotFoundPage } from '@/Pages/NotFoundPage';
import { ServicePage } from '@/Pages/ServicePage';
import { SignInPage } from '@/Pages/SignInPage';
import { SignUpPage } from '@/Pages/SignUpPage';
import { StartPage } from '@/Pages/StartPage';
import { VisionPage } from '@/Pages/VisionPage/visionPage';
import { AppLanguage } from '../Locale';
import i18n from '../Locale/i18n';

export const routes: IRoute[] = [
  {
    path: '/',
    exact: true,
    component: StartPage,
    name: 'Home Page',
    protected: false,
  },
  {
    path: `/${AppLanguage.English}`,
    exact: true,
    component: StartPage,
    name: 'Home Page',
    protected: false,
  },

  {
    path: `/${AppLanguage.Arabic}`,
    exact: true,
    component: StartPage,
    name: 'Home Page',
    protected: false,
  },
  {
    path: `/${i18n.t('routes|about-us|path')}`,
    exact: true,
    component: AboutPage,
    name: 'About Page',
    protected: false,
  },
  {
    path: `/${AppLanguage.English}/${i18n.t('routes|about-us|path')}`,
    exact: true,
    component: AboutPage,
    name: 'About Page',
    protected: false,
  },

  {
    path: `/${AppLanguage.Arabic}/${i18n.t('routes|about-us|path')}`,
    exact: true,
    component: AboutPage,
    name: 'About Page',
    protected: false,
  },

  {
    path: `/${i18n.t('routes|service|path')}`,
    exact: true,
    component: ServicePage,
    name: 'Service Page',
    protected: false,
  },
  {
    path: `/${AppLanguage.English}/${i18n.t('routes|service|path')}`,
    exact: true,
    component: ServicePage,
    name: 'Service Page',
    protected: false,
  },

  {
    path: `/${AppLanguage.Arabic}/${i18n.t('routes|service|path')}`,
    exact: true,
    component: ServicePage,
    name: 'About Page',
    protected: false,
  },
  {
    path: `/${i18n.t('routes|vision|path')}`,
    exact: true,
    component: VisionPage,
    name: 'Vision Page',
    protected: false,
  },
  {
    path: `/${AppLanguage.English}/${i18n.t('routes|vision|path')}`,
    exact: true,
    component: VisionPage,
    name: 'Vision Page',
    protected: false,
  },

  {
    path: `/${AppLanguage.Arabic}/${i18n.t('routes|vision|path')}`,
    exact: true,
    component: VisionPage,
    name: 'Vision Page',
    protected: false,
  },
  {
    path: `/${i18n.t('routes|register|path')}`,
    exact: true,
    component: SignUpPage,
    name: 'Sign up Page',
    protected: false,
  },
  {
    path: `/${AppLanguage.English}/${i18n.t('routes|register|path')}`,
    exact: true,
    component: SignUpPage,
    name: 'Sign up Page',
    protected: false,
  },

  {
    path: `/${AppLanguage.Arabic}/${i18n.t('routes|register|path')}`,
    exact: true,
    component: SignUpPage,
    name: 'Sign up Page',
    protected: false,
  },
  {
    path: `/${i18n.t('routes|login|path')}`,
    exact: true,
    component: SignInPage,
    name: 'Sign In Page',
    protected: false,
  },
  {
    path: `/${AppLanguage.English}/${i18n.t('routes|login|path')}`,
    exact: true,
    component: SignInPage,
    name: 'Sign In Page',
    protected: false,
  },

  {
    path: `/${AppLanguage.Arabic}/${i18n.t('routes|login|path')}`,
    exact: true,
    component: SignInPage,
    name: 'Sign In Page',
    protected: false,
  },
  {
    path: `/${i18n.t('routes|forget|path')}`,
    exact: true,
    component: ForgetPage,
    name: 'Forget Page',
    protected: false,
  },
  {
    path: `/${AppLanguage.English}/${i18n.t('routes|forget|path')}`,
    exact: true,
    component: ForgetPage,
    name: 'Forget Page',
    protected: false,
  },

  {
    path: `/${AppLanguage.Arabic}/${i18n.t('routes|forget|path')}`,
    exact: true,
    component: ForgetPage,
    name: 'Forget Page',
    protected: false,
  },
  {
    path: `/${i18n.t('routes|forget|path')}`,
    exact: true,
    component: ForgetPage,
    name: 'Forget Page',
    protected: false,
  },
  {
    path: `/${AppLanguage.English}/${i18n.t('routes|forget|path')}`,
    exact: true,
    component: ForgetPage,
    name: 'Forget Page',
    protected: false,
  },

  {
    path: `/${AppLanguage.Arabic}/${i18n.t('routes|forget|path')}`,
    exact: true,
    component: ForgetPage,
    name: 'Forget Page',
    protected: false,
  },
  {
    path: '/:path*',
    exact: true,
    component: NotFoundPage,
    name: 'NotFound Page',
    protected: false,
  },
  {
    path: `/${AppLanguage.English}/:path*`,
    exact: true,
    component: NotFoundPage,
    name: 'NotFound Page',
    protected: false,
  },

  {
    path: `/${AppLanguage.Arabic}/:path*`,
    exact: true,
    component: NotFoundPage,
    name: 'NotFound Page',
    protected: false,
  },
];
