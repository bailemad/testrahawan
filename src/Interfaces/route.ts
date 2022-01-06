export interface IRoute {
  path: string | string[];
  exact: boolean;
  component: any;
  name: string;
  protected: boolean;
}
