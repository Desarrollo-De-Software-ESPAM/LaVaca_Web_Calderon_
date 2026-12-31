import { useId, type InputHTMLAttributes } from 'react';
import './Input.scss';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

function Input({ label, error, id, ...props }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className="input-group">
      <label className="input-group__label" htmlFor={inputId}>
        {label}
      </label>

      <input
        id={inputId}
        className={`input-group__field ${error ? 'input-group__field--error' : ''}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />

      {error && (
        <span id={`${inputId}-error`} className="input-group__error">
          {error}
        </span>
      )}
    </div>
  );
}

export default Input;