import { MDBTypography } from 'mdb5-design-system';

export interface IErrorTextProps {
  error: string;
}
export const ErrorText: React.FunctionComponent<IErrorTextProps> = (props) => {
  // eslint-disable-next-line react/prop-types
  const { error } = props;

  if (error === '') return null;

  // return <small className="text-danger">{error}</small>;
  return (
    <MDBTypography note noteColor="danger">
      <strong>Error: {''}</strong>
      {error}
    </MDBTypography>
  );
};
