import React, { useState, useReducer } from 'react';
import {
  MDBBtn,
  MDBBtnGroup,
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalHeader,
  MDBModalTitle,
} from 'mdb5-design-system';
import i18n from '@/Config/Locale/i18n';
import { AppLanguage } from '@/Config/Locale';

type Tab = 'tab1' | 'tab2';

type State = {
  tab_name: Tab;
  tab_img: string;
};
type Action =
  | { type: 'set-tab'; payload: Tab }
  | { type: 'set-img'; payload: string }
  | { type: 'reset' };

// import { PageLink } from './pageLink';
export const LangSwitch = () => {
  const initialState: State = {
    // type all the fields you need
    tab_name: 'tab1',
    tab_img: 'tab1_img',
  };

  const reducer = (state: State, action: Action): State => {
    switch (action.type) {
      case 'set-tab': {
        return { ...state, tab_name: action.payload };
      }
      case 'set-img': {
        const mode = state.tab_name === 'tab1' ? 'tab1_img' : 'tab2_img';
        return { ...state, tab_img: mode };
      }
      case 'reset': {
        return initialState;
      }
      default:
        return initialState;
    }
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  const [staticModal, setStaticModal] = useState(false);

  const toggleShow = () => setStaticModal(!staticModal);
  const [active, setActive] = useState(false);

  return (
    <React.Fragment>
      <MDBBtn
        tag="a"
        color="none"
        className="d-md-inline-flex p-2 m-1"
        style={{ color: '#fff' }}
        onClick={toggleShow}
      >
        {
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 1C5.9 1 1 5.9 1 12s4.9 11 11 11 11-4.9 11-11S18.1 1 12 1zm8 11c0 .7-.1 1.4-.3 2-.6-1.5-1.6-3.1-3-4.7l1.8-1.8c1 1.3 1.5 2.8 1.5 4.5zM6.5 6.5c1.3 0 3.6.8 6 2.9l-3.2 3.2C7.1 9.8 6.5 7.5 6.5 6.5zm8.1 5c2.3 2.7 2.9 5 2.9 6-1.3 0-3.6-.8-6-2.9l3.1-3.1zm1.9-6.1l-1.9 1.9c-1.6-1.4-3.2-2.4-4.7-3 .7-.2 1.3-.3 2-.3 1.8 0 3.3.5 4.6 1.4zM4 12c0-.7.1-1.4.3-2 .6 1.5 1.6 3.1 3 4.7l-1.8 1.8C4.5 15.2 4 13.7 4 12zm3.5 6.6l1.9-1.9c1.6 1.4 3.2 2.4 4.7 3-.7.2-1.3.3-2 .3-1.8 0-3.3-.5-4.6-1.4z"
              fill="currentColor"
            ></path>
          </svg>
        }
        <span className="d-md-inline-flex">{i18n.t('common|language')}</span>
      </MDBBtn>

      <MDBModal
        staticBackdrop
        tabIndex="-1"
        show={staticModal}
        setShow={setStaticModal}
      >
        <MDBModalDialog>
          <MDBModalContent>
            <MDBModalHeader>
              <MDBModalTitle style={{ color: '#000' }}>
                {i18n.t('common|preferred-language')}
              </MDBModalTitle>
              <MDBBtn
                className="btn-close"
                color="none"
                onClick={toggleShow}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody>
              <MDBBtnGroup shadow="0">
                {/* <a
              className="header-link header-link--lang"
              lang={i18n.t('common|lang')}
              href={i18n.language == 'sv' ? '/en' : '/sv'}
            >
              {i18n.t('common|language')}
            </a> */}
                <MDBBtn
                  tag="a"
                  color="dark"
                  active={false}
                  href={'/' + AppLanguage.English}
                >
                  English
                </MDBBtn>
                <MDBBtn
                  tag="a"
                  color="dark"
                  active={false}
                  href={'/' + AppLanguage.Arabic}
                >
                  العربية
                </MDBBtn>
              </MDBBtnGroup>
            </MDBModalBody>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </React.Fragment>
  );
};
