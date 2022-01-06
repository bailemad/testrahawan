import {
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter,
  MDBBtn,
} from 'mdb5-design-system';
import { useEffect } from 'react';
import { ILocalStore, LocalStoreContext } from '../LocalStoreProvider';
import { NoServerRender } from '../NoServerRender';

import { useContext } from 'react';
import { TrackingContext } from '../TrackingProvider';
import i18n from '@/Config/Locale/i18n';

export const CookieBanner = () => {
  const { setActivation } = useContext(TrackingContext);
  const { store, set } = useContext(LocalStoreContext);

  const acceptCookies = (set: (settings: Partial<ILocalStore>) => void) =>
    set({ cookiesAccepted: true });

  useEffect(() => {
    store.cookiesAccepted && setActivation(store.cookiesAccepted);
  }, [store.cookiesAccepted]);

  return (
    <NoServerRender>
      {!store.cookiesAccepted && (
        // <div className="detailpage main-container">
        //   <div className="cookiebanner">
        //     <div className="cookiebanner__text">
        //       <span className="text-5">{i18n.t('common|cookie-text')}</span>
        //     </div>
        //     <div className="cookiebanner__button">
        //       <button
        //         className="primary-btn"
        //         onClick={() => acceptCookies(set)}
        //       >
        //         {i18n.t('common|cookie-btn')}
        //       </button>
        //     </div>
        //   </div>
        // </div>
        <MDBModal show={true} setShow={true} tabIndex="-1">
          <MDBModalDialog frame position="bottom">
            <MDBModalContent>
              <MDBModalBody className="py-1">
                <div className="d-flex justify-content-center align-items-center my-3">
                  {i18n.t('common|cookie-text')}
                  <MDBBtn
                    color="secondary"
                    onClick={() => acceptCookies(set)}
                    className="btn btn-success btn-sm ms-2"
                  >
                    {i18n.t('common|cookie-btn')}
                  </MDBBtn>
                </div>
              </MDBModalBody>
            </MDBModalContent>
          </MDBModalDialog>
        </MDBModal>
      )}
    </NoServerRender>
  );
};
