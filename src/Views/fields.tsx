import { Field } from 'formik';
import { MDBInput, MDBValidation } from 'mdb5-design-system';
import { CSSProperties, RefObject, ReactNode } from 'react';
import { Errormassege } from './errorMessage';

interface IFieldsProps {
  name: string;
  type: string;
  size?: string;
  label?: string;
  children?: React.ReactNode;
}
export const Fields = ({ name, type, size, label }: IFieldsProps) => {
  return (
    <Field name={name}>
      {(Fields: {
        field: JSX.IntrinsicAttributes & {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          [rest: string]: any;
          className?: string | undefined;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          tag?: any;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          wrapperTag?: any;
          id?: string | undefined;
          label?: string | undefined;
          labelId?: string | undefined;
          labelClass?: string | undefined;
          wrapperClass?: string | undefined;
          wrapperStyle?: Record<string, unknown> | undefined;
          labelStyle?: CSSProperties | undefined;
          disabled?: boolean | undefined;
          size?: string | undefined;
          readonly?: boolean | undefined;
          contrast?: boolean | undefined;
          value?: string | undefined;
          defaultValue?: string | undefined;
          name?: string | undefined;
          validation?: string | undefined;
          invalid?: boolean | undefined;
          validationTooltip?: boolean | undefined;
          labelRef?: RefObject<HTMLLabelElement> | undefined;
          textarea?: boolean | undefined;
        } & { children?: ReactNode };
      }) => {
        return (
          <>
            {/* <label htmlFor={name} style={{ display: 'block' }}>
              {label}
            </label> */}

            <MDBInput
              label={name}
              type={type}
              id={name}
              size={size}
              {...Fields.field}
              invalid
              required
              defaultChecked={Fields.field.value}
            />
            <Errormassege name={name} />
          </>
        );
      }}
    </Field>
  );
};
