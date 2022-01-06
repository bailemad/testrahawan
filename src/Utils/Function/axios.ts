import axios from 'axios';
type IOption = {
  baseURL?: string;
  timeout?: number;
  // eslint-disable-next-line @typescript-eslint/ban-types
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  // eslint-disable-next-line @typescript-eslint/ban-types
  requestAction?: (config: unknown) => {};
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  responseAction?: any;
};
export const defaultOptions: IOption = {
  baseURL: '/api',
  timeout: 5000,
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  requestAction: (config) => {},
  responseAction: null,
};

export const getRequest = (ops: IOption) => {
  const options = Object.assign(defaultOptions, ops);
  const service = axios.create({
    baseURL: options.baseURL,
    timeout: options.timeout,
  });

  service.interceptors.request.use(
    (config) => {
      options.requestAction && options.requestAction(config);
      return config;
    },
    (error) => {
      Promise.reject(error);
    },
  );
  service.interceptors.response.use(
    (response) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const res: any = response.data;
      if (options.responseAction) {
        return options.responseAction(res);
      }
      if (res.code !== 200) {
        return Promise.reject(res);
      }
      return response.data;
    },
    (error) => {
      return Promise.reject(error);
    },
  );
  return service;
};
