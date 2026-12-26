type TextFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  optional?: boolean;
  type?: "text" | "date" | "tel" | "email";
};

export default function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  required = false,
  optional = false,
  type = "text",
}: TextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="text-sm">
        {label}
        {optional && <span className="text-gray-400"> (opcional)</span>}
      </label>

      <input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm"
        type={type}
      />
    </div>
  );
}
