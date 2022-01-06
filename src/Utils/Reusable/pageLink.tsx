import React from 'react';
import {
  Link,
  NavLinkProps,
  useLocation,
  useResolvedPath,
} from 'react-router-dom';
import { Location, Path } from 'history';

interface Props {
  className: string;
  href: string;
  key?: number;
  ariaLabel?: string;
  children?: React.ReactNode;
}
export const PageLink = ({
  className,
  href,
  key,
  ariaLabel,
  children,
}: Props) => (
  <Link className={className} to={href} key={key} aria-label={ariaLabel}>
    {children}
  </Link>
);
type TMenuLinkProps = NavLinkProps & {
  isActive?: (location: Location, path: Path) => boolean;
  key?: number;
  ariaLabel?: string;
  children?: React.ReactNode;
};

// export const MenuLink = React.forwardRef<HTMLAnchorElement, TMenuLinkProps>(
//   ({ to, isActive, children, className: classNameProp = '', ...rest }, ref) => {
//     let location = useLocation();
//     let path = useResolvedPath(to);

//     let locationPathname = location.pathname;
//     let toPathname = path.pathname;

//     let isLinkActive = isActive
//       ? isActive(location, path)
//       : locationPathname.startsWith(toPathname);

//     const className = [classNameProp, isLinkActive ? 'active' : null]
//       .filter(Boolean)
//       .join(' ');
//     return (
//       <Link ref={ref} className={className} to={to}>
//         {children}
//       </Link>
//     );
//   },
// );
