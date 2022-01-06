import { INoServerRender } from '@/Interfaces/breadcrumb';
import React from 'react';

export const NoServerRender: React.FC<INoServerRender> = (props) => (
  <div>{props.children}</div>
);
