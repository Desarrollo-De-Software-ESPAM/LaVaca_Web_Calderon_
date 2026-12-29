import { useId, type TextareaHTMLAttributes } from 'react';
import './Input.scss';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

function Textarea({ label, id, ...props }: TextareaProps) {
  const autoId = useId();
  const textareaId = id ?? autoId;

  return (
    <div className="input-group">
      <label className="input-group__label" htmlFor={textareaId}>
        {label}
      </label>

      <textarea id={textareaId} className="input-group__field" {...props} />
    </div>
  );
}

export default Textarea;
