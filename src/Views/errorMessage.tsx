import { ErrorMessage } from 'formik';
export interface IErrormessageProps {
  name: string;
}
export const Errormassege = ({ name }: IErrormessageProps) => {
  // const [show, setShow] = useState(true);

  return (
    <ErrorMessage name={name}>
      {(errMessage) => {
        //  <div style={{ color: "red" }}>{errMessage}</div>;
        return <div style={{ color: 'red' }}>{errMessage}</div>;
      }}
    </ErrorMessage>
  );
};
