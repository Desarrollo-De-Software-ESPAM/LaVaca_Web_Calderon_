import Input from '../atoms/Input';
import './FormField.scss';

interface FormFieldProps {
  label: string;
  name: string;
  placeholder?: string;
  type?: string;
  value: string;
  error?: string;
  required?: boolean;
  min?: string;
  step?: string;
  onChange: (value: string) => void;
}

function FormField({
  label,
  name,
  placeholder,
  type = 'text',
  value,
  error,
  required = false,
  min,
  step,
  onChange,
}: FormFieldProps) {
  return (
    <div className="form-field">
      <Input
        label={label}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        error={error}
        required={required}
        min={min}
        step={step}
      />
    </div>
  );
}

export default FormField;