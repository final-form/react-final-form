import * as React from "react";
import {
  useField,
  FieldRenderProps,
  UseFieldConfig,
  UseFieldAutoConfig,
} from "react-final-form";

const NumberInput: React.FC<{ value?: number }> = () => null;

function NumberFieldValue() {
  const { input } = useField<number>("numberField");
  return <NumberInput value={input.value} />;
}

function NumberInputValue() {
  const { input } = useField("numberField", {
    format: (value: string) => Number(value),
    parse: (value: number) => String(value),
  });
  return <NumberInput value={input.value} />;
}

function MyComponent() {
  const field: FieldRenderProps = useField("myField");
  return <input {...field.input} />;
}

function MyTypedComponent() {
  const field: FieldRenderProps<string> = useField<string>("myField");
  return <input {...field.input} />;
}

function MyTypedComponentWithElement() {
  const field: FieldRenderProps<string, HTMLInputElement> = useField<
    string,
    HTMLInputElement
  >("myField");
  return <input {...field.input} />;
}

function TypedFieldConfig() {
  const config: UseFieldConfig<number, string> = {
    initialValue: 0,
    formatOnBlur: false,
    format: (value) => value?.toFixed(2) ?? "",
    parse: (value) =>
      typeof value === "string" ? Number(value.trim()) : value,
    validate: (value) =>
      value !== undefined && value < 0 ? "Negative" : undefined,
    isEqual: (a, b) => a === b,
  };
  const field = useField("amount", config);
  return <input {...field.input} />;
}

const numericField: UseFieldAutoConfig<number, string> = {
  // @ts-expect-error an unset field can be formatted
  format: (value) => value.toFixed(2),
  // @ts-expect-error either initial value may be missing
  isEqual: (a, b) => a.toFixed() === b.toFixed(),
  // @ts-expect-error validation also runs before the first edit
  validate: (value) => value < 0,
};

const radioField: UseFieldConfig<number, string> = {
  type: "radio",
  value: 1,
  // @ts-expect-error reading checked also passes the stored number to parse
  parse: (value) => Number(value?.trim()),
};

const changeTypeOnBlur: UseFieldConfig<number, string> = {
  format: (value) => String(value),
  // @ts-expect-error blur writes the formatted value back to the field
  formatOnBlur: true,
};

const sameValueType: UseFieldConfig<number> = {
  formatOnBlur: true,
  format: (value) => Math.round(value ?? 0),
  // @ts-expect-error parse must return a number or undefined
  parse: (value) => String(value),
};

const nullableNumber: UseFieldConfig<number | null, string> = {
  initialValue: null,
  // @ts-expect-error null is normalized to "" before formatting by default
  format: (value) => (value == null ? "" : value.toFixed(2)),
};

const formatNullableNumber: UseFieldConfig<number | null, string> = {
  format: (value) => (typeof value === "number" ? value.toFixed(2) : ""),
};

const optionalNumberOnBlur: UseFieldConfig<number, number | undefined> = {
  formatOnBlur: true,
  format: (value) => value,
};

const mixedResultOnBlur: UseFieldConfig<number, number | string | undefined> = {
  // @ts-expect-error one possible result cannot be written back to a number field
  formatOnBlur: true,
};
