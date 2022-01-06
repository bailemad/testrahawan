import { IAuthContainerProps } from '@/Interfaces/authCon';
import {
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardHeader,
  MDBCardBody,
} from 'mdb5-design-system';

export const AuthCon: React.FunctionComponent<IAuthContainerProps> = (
  authContainerProps,
) => {
  return (
    <MDBContainer>
      <MDBRow>
        <MDBCol>
          <MDBCard className="mt-5">
            <MDBCardHeader className="bg-primary text-white">
              {authContainerProps.header}
            </MDBCardHeader>
            <MDBCardBody>{authContainerProps.children}</MDBCardBody>
          </MDBCard>
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
};
