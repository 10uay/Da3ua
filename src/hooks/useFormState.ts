import { useState } from '@/utils/imports';

// hooks/useFormState.js
export const useFormState = (initialState = {}) => {
  const [formState, setFormState] = useState({
    values: initialState,
    errors: {},
    loading: false,
    disabled: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({
      ...prev,
      values: { ...prev.values, [name]: value },
      errors: { ...prev.errors, [name]: '' }
    }));
  };

  const setLoading = (isLoading: boolean) => {
    setFormState(prev => ({
      ...prev,
      loading: isLoading,
      disabled: isLoading
    }));
  };

  return {
    ...formState,
    handleChange,
    setLoading,
    setErrors: (errors: Record<string, string>) =>
      setFormState(prev => ({ ...prev, errors }))
  }
}