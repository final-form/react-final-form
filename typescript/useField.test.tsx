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
    format: (value) => value.toFixed(2),
    parse: (value) => Number(value.trim()),
    validate: (value) => (value < 0 ? "Negative" : undefined),
  };
  const field = useField("amount", config);
  return <input {...field.input} />;
}

const numericField: UseFieldAutoConfig<number, string> = {
  format(value) {
    // @ts-expect-error format receives the stored number
    value.trim();
    return String(value);
  },
  parse(value) {
    // @ts-expect-error parse receives the formatted string
    value.toFixed();
    return Number(value);
  },
  validate(value) {
    // @ts-expect-error validate receives the stored number
    return value.trim();
  },
};

const sameValueType: UseFieldConfig<number> = {
  // @ts-expect-error parse must return a number
  parse: (value) => String(value),
};
