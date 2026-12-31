import { useRef, type ChangeEvent } from 'react';

import Button from '../atoms/Button';

import './ImagePicker.scss';

interface ImagePickerProps {
  label: string;
  image?: string;
  placeholder: string;
  shape?: 'circle' | 'wide';
  onSelect: (file: File) => void;
  onRemove: () => void;
}

function ImagePicker({
  label,
  image,
  placeholder,
  shape = 'wide',
  onSelect,
  onRemove,
}: ImagePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      onSelect(file);
    }

    // Permite volver a elegir el mismo archivo.
    event.target.value = '';
  };

  const previewClass = `image-picker__preview image-picker__preview--${shape}`;

  return (
    <div className="image-picker">
      {image ? (
        <img className={previewClass} src={image} alt={label} />
      ) : (
        <span className={previewClass} aria-hidden="true">
          {placeholder}
        </span>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        aria-label={label}
        hidden
        onChange={handleChange}
      />

      <div className="image-picker__actions">
        <Button
          type="button"
          variant="outline"
          onClick={() => inputRef.current?.click()}
        >
          {image ? 'Cambiar foto' : 'Subir foto'}
        </Button>

        {image && (
          <Button type="button" variant="outline" onClick={onRemove}>
            Quitar foto
          </Button>
        )}
      </div>
    </div>
  );
}

export default ImagePicker;
