type ChipOption<T extends string> = {
  value: T;
  label: string;
};

type ChipGroupsProps<T extends string> = {
  legend: string;
  name: string;
  options: readonly ChipOption<T>[];
  value: T | "";
  onChange: (value: T) => void;
  required?: boolean;
};

export default function ChipGroup<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  required = false,
}: ChipGroupsProps<T>) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option.value} className="cursor-pointer">
            <input
              className="peer sr-only"
              type="radio"
              name={name}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              required={required}
            />
            <span className="inline-flex h-8 items-center rounded-full border border-gray-200 px-3 text-xs  text-[#374151] peer-checked:border-orange-500 peer-checked:bg-orange-500 peer-checked:text-white">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
