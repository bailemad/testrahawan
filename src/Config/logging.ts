const DEFAULT_NAMESPACE = 'SysGame';

const info = (message: unknown, namespace?: string) => {
  if (typeof message === 'string') {
    console.log(
      `[${getDate()}] [${namespace || DEFAULT_NAMESPACE}] [INFO] ${message}`,
    );
  } else {
    console.log(
      `[${getDate()}] [${namespace || DEFAULT_NAMESPACE}] [INFO]`,
      message,
    );
  }
};

const warn = (message: unknown, namespace?: string) => {
  if (typeof message === 'string') {
    console.log(
      `[${getDate()}] [${namespace || DEFAULT_NAMESPACE}] [WARN] ${message}`,
    );
  } else {
    console.log(
      `[${getDate()}] [${namespace || DEFAULT_NAMESPACE}] [WARN]`,
      message,
    );
  }
};

const error = (message: unknown, namespace?: string) => {
  if (typeof message === 'string') {
    console.log(
      `[${getDate()}] [${namespace || DEFAULT_NAMESPACE}] [ERROR] ${message}`,
    );
  } else {
    console.log(
      `[${getDate()}] [${namespace || DEFAULT_NAMESPACE}] [ERROR]`,
      message,
    );
  }
};

const getDate = () => {
  return new Date().toISOString();
};

export const logging = { info, warn, error };

// export default logging;
