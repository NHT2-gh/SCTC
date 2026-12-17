import React, { useEffect, useRef, useState } from "react";
import { FieldOption, SelectFieldConfig } from "../../form/type";
import { ChevronDownIcon } from "lucide-react";
import InputText from "../input/input-text";

export default function Select({
  id,
  type = "select",
  name,
  options: optionsProps,
  className,
  value,
  disabled = false,
  defaultValue,
  placeholder = "Select an option",
  readOnly = false,
  isSearchable = false,
  handleOnChange,
  ...props
}: SelectFieldConfig) {
  const [valueSelected, setValueSelected] = useState(value || "");
  const [options, setOptions] = useState<FieldOption[]>(optionsProps);
  const selectRef = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    if (value && String(value).trim()) setValueSelected(value);
    else setValueSelected(defaultValue || "");
  }, [value, defaultValue]);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newValue = e.target.value;
    setValueSelected(newValue);
    handleOnChange?.(newValue);
  };

  const handleSearch = (value: string) => {
    const filteredOptions = optionsProps.filter((option) =>
      String(option.label)
        .toLocaleLowerCase()
        .includes(value.toLocaleLowerCase()),
    );
    if (filteredOptions.length > 0) {
      handleOnChange?.(String(filteredOptions[0].value));
      selectRef.current?.focus();
    }

    setOptions(filteredOptions);
  };

  return (
    <div className="relative" hidden={props.hidden}>
      {isSearchable && (
        <div className="absolute z-10 right-10 inset-1">
          <InputText
            type={"text"}
            placeholder={placeholder}
            debounceTime={300}
            value={options
              .find((option) => option.value === valueSelected)
              ?.label?.toString()}
            handleKeyDown={(value) => handleSearch(value)}
            className="bg-gray-50 border-none h-full"
          />
        </div>
      )}

      <select
        id={id}
        ref={selectRef}
        name={name}
        className={`h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 pr-11 text-sm shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 ${
          valueSelected !== ""
            ? "text-gray-800 dark:text-white/90"
            : "text-gray-400 dark:text-gray-400"
        } ${className}`}
        value={valueSelected}
        defaultValue={defaultValue}
        onChange={handleChange}
        disabled={disabled || readOnly}
      >
        <option
          key={"placeholder"}
          value={""}
          //   disabled={true}
          className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
        >
          {placeholder}
        </option>
        {/* Map over options */}
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
            className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
          >
            {option.label}
          </option>
        ))}
      </select>

      {!disabled && (
        <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
          <ChevronDownIcon />
        </span>
      )}
    </div>
  );
}
