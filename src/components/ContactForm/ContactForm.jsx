import { useId } from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import css from './ContactForm.module.css';

const initialValues = {
  name: '',
  number: '',
};

const validationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(3, 'Name must contain at least 3 characters')
    .max(50, 'Name must contain at most 50 characters')
    .required('Name is required'),
  number: Yup.string()
    .trim()
    .min(3, 'Number must contain at least 3 characters')
    .max(50, 'Number must contain at most 50 characters')
    .matches(/^[0-9+\-\s()]+$/, 'Invalid phone number format')
    .required('Number is required'),

});

export default function ContactForm({ onAdd }) {
  const nameFieldId = useId();
  const numberFieldId = useId();

  const handleSubmit = (values, actions) => {
    onAdd({
      name: values.name.trim(),
      number: values.number.trim(),
    });

    actions.resetForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
        <label htmlFor={nameFieldId} className={css.label}>
          Name
          <Field id={nameFieldId} className={css.input} type="text" name="name" />
          <ErrorMessage className={css.error} name="name" component="span" />
        </label>

        <label htmlFor={numberFieldId} className={css.label}>
          Number
          <Field id={numberFieldId} className={css.input} type="text" name="number" />
          <ErrorMessage className={css.error} name="number" component="span" />
        </label>

        <button className={css.button} type="submit">
          Add contact
        </button>
      </Form>
    </Formik>
  );
}
