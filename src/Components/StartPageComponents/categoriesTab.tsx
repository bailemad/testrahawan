import { useReducer } from 'react';
import {
  MDBTabs,
  MDBTabsItem,
  MDBTabsLink,
  MDBTabsContent,
  MDBTabsPane,
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBCardImage,
  MDBCardHeader,
  MDBBtn,
  MDBBtnGroup,
  // MDBCardLink,
  MDBInput,
} from 'mdb5-design-system';
import { EnvSettings } from '@/Config/env/envSettings';

type Tab = 'tab1' | 'tab2';

type State = {
  tab_name: Tab;
  tab_img: string;
};
type Action =
  | { type: 'set-tab'; payload: Tab }
  | { type: 'set-img'; payload: string }
  | { type: 'reset' };

export interface ICategoriesTabProps {
  children?: React.ReactNode;
  env: EnvSettings;
}

export const CategoriesTab: React.FC<ICategoriesTabProps> = () => {
  const tab1_img =
    'https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_1899,h_749/v1613521435/assets/bc/0529b6-c37a-416b-9907-2cb44c4c2888/original/Earner_Home_bg_desktop2x.png';
  const tab2_img =
    'https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_1899,h_805/v1613521692/assets/d9/ce6c00-32b0-4b93-9f0d-6f927d93da08/original/Rider_Home_bg_desktop2x.png';

  const initialState: State = {
    // type all the fields you need
    tab_name: 'tab1',
    tab_img: tab1_img,
  };

  const reducer = (state: State, action: Action): State => {
    switch (action.type) {
      case 'set-tab': {
        return { ...state, tab_name: action.payload };
      }
      case 'set-img': {
        const mode = state.tab_name === 'tab1' ? tab1_img : tab2_img;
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

  const handleMoreClick = (value: Tab) => {
    if (value === state.tab_name) {
      return;
    }
    dispatch({ type: 'set-tab', payload: value });
    dispatch({ type: 'set-img', payload: value });
  };

  return (
    <>
      <div
        id="into-example"
        className="p-5 text-center bg-image"
        style={{
          backgroundImage: `url(${state.tab_img})`,
          height: 600,
        }}
      >
        <div className="mask" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
          <div className="d-flex justify-content-center align-items-center h-100">
            <MDBCard style={{ maxWidth: '45rem' }}>
              <MDBCardHeader>
                <MDBTabs fill className="mb-3">
                  <MDBTabsItem>
                    <MDBTabsLink
                      onClick={() => handleMoreClick('tab1')}
                      active={state.tab_name === 'tab1'}
                    >
                      <MDBCardImage
                        src="https://www.uber-assets.com/image/upload/v1558389718/assets/8e/33c8c0-f7e9-467c-924b-c70232943a47/original/Earn-filled.svg"
                        alt="..."
                        position="top"
                        style={{ maxWidth: '2rem' }}
                      />
                      <span>Drive or Call</span>
                    </MDBTabsLink>
                  </MDBTabsItem>
                  <MDBTabsItem>
                    <MDBTabsLink
                      onClick={() => handleMoreClick('tab2')}
                      active={state.tab_name === 'tab2'}
                    >
                      <MDBCardImage
                        src="https://www.uber-assets.com/image/upload/v1542252540/assets/6d/87af17-3970-4d01-8936-1b0ba102ea6e/original/car-front-outlined.svg"
                        alt="..."
                        position="top"
                        style={{ maxWidth: '2rem' }}
                      />
                      <span>Ride</span>
                    </MDBTabsLink>
                  </MDBTabsItem>
                </MDBTabs>
              </MDBCardHeader>
              <MDBCardBody>
                <MDBTabsContent className="text-start justify-content-center">
                  <MDBTabsPane show={state.tab_name === 'tab1'}>
                    <MDBCardTitle className="fs-2">
                      Get in the driver’s seat and get paid
                    </MDBCardTitle>
                    <MDBCardText>
                      Drive on the platform with the largest network of active
                      riders.
                    </MDBCardText>
                    <MDBBtnGroup shadow="0">
                      <MDBBtn className="mx-2" color="dark">
                        Sign up to drive
                      </MDBBtn>
                      <MDBBtn color="link" tag="a" href="#!">
                        Learn more about driving and...
                      </MDBBtn>
                    </MDBBtnGroup>
                  </MDBTabsPane>
                  <MDBTabsPane show={state.tab_name === 'tab2'}>
                    <MDBCardTitle className="fs-2">
                      Request a ride now
                    </MDBCardTitle>
                    <MDBCardBody>
                      <MDBInput
                        label="Example label"
                        type="text"
                        id="formWhite"
                        contrast
                      />
                    </MDBCardBody>
                    <MDBBtnGroup shadow="0">
                      <MDBBtn className="mx-2" color="dark">
                        Request now
                      </MDBBtn>
                      <MDBBtn color="link" tag="a" href="#!">
                        Schedule for later
                      </MDBBtn>
                    </MDBBtnGroup>
                  </MDBTabsPane>
                </MDBTabsContent>
              </MDBCardBody>
            </MDBCard>
          </div>
        </div>
      </div>
      <div
        className="p-5 text-center bg-image"
        style={{
          backgroundImage:
            "url('https://www.uber-assets.com/image/upload/v1613106985/assets/0e/47aa71-35cb-459a-a975-78c61ea300e2/original/HP-U4B-NYC-bkg.png')",
          height: 220,
        }}
      >
        <div className="mask">
          <div className="d-flex justify-content-start align-items-center h-100 ps-3">
            <div className="text-start ps-3">
              <h1 className="mb-3">Rahawan for Business</h1>
              <h4 className="mb-3">
                Transform the way your company moves and feeds its people.
              </h4>
              <MDBBtn className="mx-2 btn-lg" color="dark">
                Call to action
              </MDBBtn>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
