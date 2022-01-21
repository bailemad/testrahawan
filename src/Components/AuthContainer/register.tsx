import i18n from '@/Config/Locale/i18n';
import { logging } from '@/Config/logging';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
  User,
} from 'firebase/auth';
import { collection, doc, setDoc } from 'firebase/firestore';
import {
  MDBBtn,
  MDBCol,
  MDBContainer,
  MDBInput,
  MDBInputGroup,
  MDBInputGroupElement,
  MDBInputGroupText,
  MDBRadio,
  MDBRow,
  MDBSpinner,
  MDBValidation,
} from 'mdb5-design-system';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, useFirestore, useStorage, useUser } from 'reactfire';
import {
  UploadTaskSnapshot,
  UploadTask,
  StorageReference,
  ref,
  uploadBytesResumable,
} from 'firebase/storage';
import { UploadProgress } from '@/Views/uploadProgress';
import { ErrorText } from '@/Views/errorText';
import { fixLangPagePath } from '@/Utils/Function';

export const Register = () => {
  const auth = useAuth();
  const firestore = useFirestore();
  const storage = useStorage();
  const driverCollection = collection(firestore, 'drivers');
  const naigvate = useNavigate();
  const [uploadTask, setUploadTask] = useState<UploadTask | undefined>(
    undefined,
  );
  const [imgToUpload, setImgToupload] = useState<StorageReference | undefined>(
    undefined,
  );
  const [selectedFile, setSelectedFile] = useState<File | undefined>();
  const [isSelected, setIsSelected] = useState<boolean>(false);
  //const [filesToUpload, setFilesToUpload] = useState([] as FileToUpload[]);
  const { data: currUser } = useUser();
  const [registering, setRegistering] = useState<boolean>(false);
  const [driver, setDriver] = useState({
    firstname: '',
    lastname: '',
    email: '',
    password: '',
    gender: '',
    error: '',
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleChange = (e: React.ChangeEvent<any>) => {
    setDriver({
      ...driver,
      [e.target.name]: e.target.value,
      error: '',
    });
  };

  const handleUploadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.currentTarget.files?.length) {
      setSelectedFile(e.currentTarget.files[0]);
      setIsSelected(true);
    }
  };
  const signUpWithEmailAndPassword = () => {
    if (
      driver.email.length < 0 ||
      driver.password.length < 0 ||
      driver.firstname.length < 0 ||
      driver.lastname.length < 0 ||
      driver.gender.length < 0
    ) {
      return;
    }
    if (
      driver.email === '' ||
      driver.password === '' ||
      driver.firstname === '' ||
      driver.lastname === '' ||
      driver.gender === ''
    ) {
      return;
    }

    if (driver.error !== '') {
      setDriver({
        ...driver,
        error: '',
      });
    }

    setRegistering(true);
    async () => {
      await createUserWithEmailAndPassword(auth, driver.email, driver.password)
        .then(async (result) => {
          //logging.info(result, nameof(SignUp2));

          const user = result.user;
          //verifyBeforeUpdateEmail
          await updateProfile(user, {
            displayName: user.email?.split('@')[0],
            photoURL: 'https://example.com/jane-q-user/profile.jpg',
          });

          await setDoc(doc(driverCollection, user.uid), {
            uid: user.uid,
            displayname: user.email?.split('@')[0],
            authProvider: 'local',
            email: driver.email,
            firtname: driver.firstname,
            lastname: driver.lastname,
          });
          if (selectedFile !== null) {
            const newRef = ref(
              storage,
              `${user.uid}/images/${selectedFile?.name}`,
            );
            setImgToupload(newRef);
            // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
            const uploadTask = uploadBytesResumable(newRef, selectedFile!);
            uploadTask.then(() => {
              logging.info('upload complete');
              setUploadTask(undefined);
            });
            setUploadTask(uploadTask);
          }
          await sendEmailVerification(user);
          auth.signOut();
          naigvate(`/`);
        })
        .catch((error) => {
          logging.error(error);
          if (error.code.includes('auth/weak-password')) {
            setDriver({
              ...driver,
              error: 'Please enter a stronger password.',
            });
          } else if (error.code.includes('auth/email-already-in-use')) {
            setDriver({
              ...driver,
              error: 'Email already in use.',
            });
          } else if (error.code.includes('auth/invalid-email')) {
            setDriver({
              ...driver,
              error: 'Email is invalid.',
            });
          } else {
            setDriver({
              ...driver,
              error: 'Unable to register.  Please try again later.',
            });
          }
          setRegistering(false);
        });
    };
  };
  // eslint-disable-next-line @typescript-eslint/no-empty-function

  const unmounted = useRef(false);
  useEffect(() => {
    return () => {
      unmounted.current = true;
    };
  }, [uploadTask, imgToUpload]);
  return (
    <>
      <MDBContainer className="d-flex fluid" breakpoint="lg">
        <MDBRow className="g-2 flex-md-fill">
          <MDBCol
            md="12"
            lg="12"
            className="g-2 flex-md-fill g-lg-3 gy-5"
            style={{
              backgroundImage:
                "url('https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_698,h_465/v1579807296/assets/99/1eefcc-0df5-47b3-b678-e815a16d4d54/original/UF-EMEA-Carrier.jpg')",
            }}
          >
            <div className="pb-3"></div>
            <MDBRow>
              <MDBCol md="6" className="col-example">
                <div className="d-flex justify-content-start align-items-center h-100 ps-3">
                  <div className="text-start ps-5 text-light">
                    <h1 className="mb-3 fw-bolder fs-1">
                      {i18n.t('pages|aboutuspage|heading')}
                    </h1>
                  </div>
                </div>
              </MDBCol>
              <MDBCol
                md="6"
                className="shadow-5"
                style={{ backgroundColor: 'rgb(255, 255, 255)' }}
              >
                <div className="p-3">
                  <div>
                    <h3 className="mb-3 fs-3">
                      {i18n.t('pages|registerpage|registerpage-title')}
                    </h3>
                  </div>
                  <MDBValidation noValidate>
                    <div className="row mb-4 form-outline">
                      <div className="col">
                        <div className="form-outline">
                          <MDBInput
                            label={`${i18n.t(
                              'pages|registerpage|firstname-label',
                            )}`}
                            id="firstname"
                            type="text"
                            name="firstname"
                            value={driver.firstname}
                            onChange={handleChange}
                            required
                            invalid
                          />
                        </div>
                      </div>
                      <div className="col">
                        <div className="form-outline">
                          <MDBInput
                            label={`${i18n.t(
                              'pages|registerpage|lastname-label',
                            )}`}
                            id="lastname"
                            type="text"
                            name="lastname"
                            value={driver.lastname}
                            onChange={handleChange}
                            required
                            invalid
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-outline mb-4">
                      <MDBInput
                        label={`${i18n.t('pages|registerpage|email-label')}`}
                        id="email"
                        type="email"
                        name="email"
                        value={driver.email}
                        onChange={handleChange}
                        required
                        invalid
                      />
                    </div>

                    <div className="form-outline mb-4">
                      <MDBInput
                        autoComplete="new-password"
                        label={`${i18n.t('pages|registerpage|password-label')}`}
                        type="password"
                        name="password"
                        id="password"
                        value={driver.password}
                        onChange={handleChange}
                        required
                        invalid
                      />
                    </div>
                    <div className="form-outline mb-4">
                      <MDBRadio
                        name="gender"
                        id="male"
                        value="male"
                        label={`${i18n.t('pages|registerpage|male-label')}`}
                        onChange={handleChange}
                        required
                        invalid
                        inline
                      />
                      <MDBRadio
                        name="gender"
                        id="female"
                        value="female"
                        label={`${i18n.t('pages|registerpage|female-label')}`}
                        onChange={handleChange}
                        required
                        invalid
                        inline
                      />
                    </div>
                    <div className="form-outline mb-4">
                      <MDBInputGroup className="mb-3">
                        <MDBInputGroupElement
                          type="file"
                          id="inputGroupFile02"
                          accept="image/png, image/jpeg"
                          onChange={handleUploadChange}
                          required
                        />
                        <MDBInputGroupText
                          tag="label"
                          htmlFor="inputGroupFile02"
                        >
                          {i18n.t('pages|registerpage|upload-label')}
                        </MDBInputGroupText>
                      </MDBInputGroup>
                      {isSelected ? (
                        <div>
                          <p>
                            {i18n.t('pages|registerpage|upload-size')}:{' '}
                            {selectedFile?.size}
                          </p>
                        </div>
                      ) : (
                        ''
                      )}
                      {uploadTask ? (
                        <UploadProgress
                          uploadTask={uploadTask}
                          storageRef={imgToUpload}
                        />
                      ) : (
                        ''
                      )}
                    </div>
                    <MDBRow>
                      <MDBCol md="4" className="col-example">
                        <MDBBtn
                          disabled={registering}
                          color="dark"
                          onClick={signUpWithEmailAndPassword}
                        >
                          {registering ? (
                            <>
                              <MDBSpinner size="sm" role="status" tag="span" />
                              <span className="visually-hidden">
                                Loading...
                              </span>
                            </>
                          ) : (
                            `${i18n.t('pages|registerpage|register-btn-text')}`
                          )}
                        </MDBBtn>
                      </MDBCol>
                      <MDBCol md="8" className="col-example">
                        <small>
                          <p className="m-1 text-center">
                            <Link
                              to={fixLangPagePath(
                                i18n.language,
                                i18n.t('routes|login|path'),
                              )}
                            >
                              {i18n.t('pages|registerpage|signin-link-text')}
                            </Link>
                          </p>
                        </small>
                      </MDBCol>
                    </MDBRow>
                    <ErrorText error={driver.error} />
                  </MDBValidation>
                </div>
              </MDBCol>
            </MDBRow>
          </MDBCol>
        </MDBRow>
      </MDBContainer>
    </>
  );
};
