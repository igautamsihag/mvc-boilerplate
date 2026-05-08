import React, { useState, ChangeEvent } from "react";

type FormValues = Record<string, string>;

interface UseFormReturn<T> {
  values: T;
  handleChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleSubmit: (callback: () => Promise<void> | void) => (e: React.SyntheticEvent<HTMLFormElement>) => void;
  resetForm: () => void;
}

export function useForm<T extends Record<string, any>>(initialValues: T){
  const [values, setValues] = useState<T>(initialValues);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = (callback: () => Promise<void> | void) =>
    (e: React.SyntheticEvent<HTMLFormElement>) => {
      e.preventDefault();
      callback();
    };

  const resetForm = () => setValues(initialValues);

  return { values, handleChange, handleSubmit, resetForm };
}