import { Auth, User } from 'firebase/auth';
import { MDBNavbarBrand } from 'mdb5-design-system';
import { useAuth } from 'reactfire';

export interface IUserDetailsProps {
  user: User | null;
}

export const UserDetails: React.FC<IUserDetailsProps> = (userProps) => {
  const auth = useAuth();
  const signOut = (auth: Auth) =>
    auth.signOut().then(() => console.log('signed out'));
  return (
    <>
      <MDBNavbarBrand href="/profile">
        <span>welcome {userProps.user?.displayName}...</span>
      </MDBNavbarBrand>
      <MDBNavbarBrand>
        <span>welcome {userProps.user?.displayName}...</span>
      </MDBNavbarBrand>

      {/* <CardSection title="Providers">
                    <ul>
                        {props.user?.providerData?.map((profile) => (
                            <li key={profile?.providerId}>{profile?.providerId}</li>
                        ))}
                    </ul>
                </CardSection> */}
      {/* <CardSection title="Sign Out">
                    <MDBBtn
                        color="success"
                        onClick={() => signOut(auth)}
                        style={{ backgroundColor: '#dd4b39' }} />
                </CardSection> */}
    </>
  );
};

export const CardSection = ({
  children,
  title,
}: React.PropsWithChildren<{ title: string }>) => {
  return (
    <div className="w-full">
      <div className="h-10 bg-blue-100 p-2">
        <h3>{title}</h3>
      </div>
      <div className="p-2">{children}</div>
    </div>
  );
};
