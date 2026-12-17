type Option<T extends string> = {
  value: T
  label: string
}

type SelectFieldProps<T extends string> = {
  id: string
  label: string
  value: T | ""
  options: readonly Option<T>[]
  onChange: (value: T | "") => void
  placeholder?: string
  required?: boolean
}
export default function SelectField<T extends string>({ id, label, value, options, onChange, placeholder = "Selecione", required = false }: SelectFieldProps<T>) {

  return (
    <div>
      <label htmlFor={id} className="text-sm">
        {label}
      </label>

      <select id={id} value={value} onChange={(event) => onChange(event.target.value as T | "")} required={required} className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm">
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}