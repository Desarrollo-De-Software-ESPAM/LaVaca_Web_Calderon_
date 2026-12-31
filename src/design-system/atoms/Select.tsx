import { useId, type SelectHTMLAttributes } from 'react';
import './Input.scss';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
}

function Select({ label, id, children, ...props }: SelectProps) {
  const autoId = useId();
  const selectId = id ?? autoId;

  return (
    <div className="input-group">
      <label className="input-group__label" htmlFor={selectId}>
        {label}
      </label>

      <select id={selectId} className="input-group__field" {...props}>
        {children}
      </select>
    </div>
  );
}

export default Select;
