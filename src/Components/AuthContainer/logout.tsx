import { logging } from '@/Config/logging';
import { MDBBtn, MDBPopcofirm, MDBPopconfirmMessage } from 'mdb5-design-system';
import { useNavigate } from 'react-router-dom';
import { useAuth } from 'reactfire';
import { AuthCon } from './authCon';

export const Logout = () => {
  const navigate = useNavigate();
  const auth = useAuth();

  const handleClick = () => {
    auth
      .signOut()
      .then(() => navigate(`/`))
      .catch((error) => logging.error(error));
  };

  return (
    // <AuthCon header="Logout">
    //   <p className="text-center">Are you sure you want to logout?</p>
    //   <div className="text-center">
    //     <MDBBtn color="danger" className="mr-2" onClick={() => navigate(-1)}>
    //       Cancel
    //     </MDBBtn>
    //     <MDBBtn color="info" className="mr-2" onClick={() => handleClick()}>
    //       Logout
    //     </MDBBtn>
    //   </div>
    // </AuthCon>
    <MDBPopcofirm
      className=""
      modal={true}
      confirmBtnText="test1"
      cancelBtnText="no"
      onClick={() => handleClick()}
    >
      <MDBPopconfirmMessage>This is example</MDBPopconfirmMessage>
    </MDBPopcofirm>
  );
};
