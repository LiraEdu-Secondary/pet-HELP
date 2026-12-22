type TextAreaFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  optional?: boolean;
  maxLength?: number;
  rows?: number;
};

export default function TextAreaField({
  id,
  label,
  value,
  onChange,
  placeholder,
  required = false,
  optional = false,
  maxLength,
  rows = 4,
}: TextAreaFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="text-sm">
        {label}
        {optional && <span className="text-gray-400"> (opcional)</span>}
      </label>

      <textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        rows={rows}
        className="mt-1 w-full resize-none rounded-lg border border-gray-200 px-3 py-2 text-sm"
      />
    </div>
  );
}
