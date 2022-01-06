export interface ITrackingContext {
  activateMatomo: boolean;
  setActivation: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface ITrackingContextProps {
  initalActivation: boolean;
}
