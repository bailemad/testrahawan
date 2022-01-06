import { createBrowserHistory } from 'history';

export const browserHistory = createBrowserHistory();

export const goTo = (path: string) => {
  browserHistory.push(path);
};

export const getRoute = () => {
  return browserHistory.location.pathname;
};
