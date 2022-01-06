import React, { useEffect, useState } from 'react';

export interface ILocalStore {
  cookiesAccepted: boolean;
}

export interface ILocalStoreContextData {
  set: (settings: Partial<ILocalStore>) => void;
  store: ILocalStore;
}

export interface ILocalStoreContextData2 {
  setStore: React.Dispatch<React.SetStateAction<ILocalStore>>;
  store: ILocalStore;
}
const defaultSettings: ILocalStoreContextData = {
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  set: () => {},
  store: {
    cookiesAccepted: false,
  },
};

const defaultSettings2: ILocalStoreContextData2 = {
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  setStore: () => {},
  store: {
    cookiesAccepted: false,
  },
};

export const LocalStoreContext =
  React.createContext<ILocalStoreContextData>(defaultSettings);

export const LocalStoreContext2 =
  React.createContext<ILocalStoreContextData2>(defaultSettings2);

export interface ILocalStoreProviderState {
  store: ILocalStore;
}

export const LocalStoreProvider2: React.FC<ILocalStoreProviderState> = ({
  store,
  children,
}) => {
  const storeName = 'ober-store';
  const [storeGet, setStore] = useState(store);

  const data: ILocalStoreContextData2 = {
    setStore: setStore,
    store: storeGet,
  };

  useEffect(() => {
    if (!localStorage) return;

    const data = localStorage.getItem(storeName);
    if (!data) return;

    const store = JSON.parse(data) as ILocalStore;
    if (!store) return;

    setStore(store);
  }, [storeGet]);

  return (
    <LocalStoreContext2.Provider value={data}>
      {children}
    </LocalStoreContext2.Provider>
  );
};

export class LocalStoreProvider extends React.Component<
  // eslint-disable-next-line @typescript-eslint/ban-types
  {},
  ILocalStoreProviderState
> {
  state: ILocalStoreProviderState = {
    store: { ...defaultSettings.store },
  };

  componentDidMount() {
    this.loadData();
  }

  private storeName = 'ober-store';

  loadData() {
    if (!localStorage) return;

    const data = localStorage.getItem(this.storeName);
    if (!data) return;

    const store = JSON.parse(data) as ILocalStore;
    if (!store) return;

    this.setState({ store });
  }

  set = (store: Partial<ILocalStore>) => {
    this.setState(
      (state) => ({
        store: {
          ...state.store,
          ...store,
        },
      }),
      () => {
        if (!localStorage) return;
        localStorage.setItem(this.storeName, JSON.stringify(this.state.store));
      },
    );
  };

  render() {
    const data: ILocalStoreContextData = {
      set: this.set,
      store: this.state.store,
    };

    return (
      <LocalStoreContext.Provider value={data}>
        {this.props.children}
      </LocalStoreContext.Provider>
    );
  }
}
