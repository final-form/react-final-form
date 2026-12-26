import * as React from "react";
import type {
  FormApi,
  Config,
  Decorator,
  FormState,
  FormSubscription,
  FieldSubscription,
  FieldValidator,
} from "final-form";

type SupportedInputs = "input" | "select" | "textarea";

export interface ReactContext<FormValues = Record<string, any>> {
  reactFinalForm: FormApi<FormValues>;
}

export interface FieldInputProps<
  FieldValue = any,
  T = any,
> {
  name: string;
  onBlur: (event?: React.FocusEvent<T>) => void;
  onChange: (event: React.ChangeEvent<T> | any) => void;
  onFocus: (event?: React.FocusEvent<T>) => void;
  value: FieldValue;
  checked?: boolean;
  multiple?: boolean;
  type?: string;
}

export interface FieldRenderProps<
  FieldValue = any,
  T = any,
  _FormValues = any,
> {
  input: FieldInputProps<FieldValue, T>;
  meta: {
    active?: boolean;
    data?: Record<string, any>;
    dirty?: boolean;
    dirtySinceLastSubmit?: boolean;
    error?: any;
    initial?: any;
    invalid?: boolean;
    length?: number;
    modified?: boolean;
    modifiedSinceLastSubmit?: boolean;
    pristine?: boolean;
    submitError?: any;
    submitFailed?: boolean;
    submitSucceeded?: boolean;
    submitting?: boolean;
    touched?: boolean;
    valid?: boolean;
    validating?: boolean;
    visited?: boolean;
  };
}

// Re-export of FieldMetaState for backwards compatibility
// (removed from original sources in v7.0.0 but re-exported here)
export type FieldMetaState<FieldValue = any> = FieldRenderProps<FieldValue>['meta'];

export interface SubmitEvent {
  preventDefault?: () => void;
  stopPropagation?: () => void;
}

export interface FormRenderProps<FormValues = Record<string, any>>
  extends FormState<FormValues> {
  handleSubmit: (
    event?: SubmitEvent,
  ) => Promise<Record<string, any> | undefined> | undefined;
  form: FormApi<FormValues>;
}

export interface FormSpyRenderProps<FormValues = Record<string, any>>
  extends FormState<FormValues> {
  form: FormApi<FormValues>;
}

export interface RenderableProps<T> {
  component?: React.ComponentType<any> | SupportedInputs;
  children?: ((props: T) => React.ReactNode) | React.ReactNode;
  render?: (props: T) => React.ReactNode;
}

export interface FormProps<FormValues = Record<string, any>>
  extends Config<FormValues>,
    RenderableProps<FormRenderProps<FormValues>> {
  subscription?: FormSubscription;
  decorators?: Decorator<FormValues>[];
  form?: FormApi<FormValues>;
  initialValuesEqual?: (
    a?: Record<string, any>,
    b?: Record<string, any>,
  ) => boolean;
  __versions?: Record<string, string>;
}

export interface UseFieldAutoConfig<FieldValue = any, InputValue = FieldValue> {
  afterSubmit?: () => void;
  allowNull?: boolean;
  beforeSubmit?: () => void | false;
  component?: RenderableProps<any>["component"];
  data?: Record<string, any>;
  defaultValue?: FieldValue;
  // By default, a null field is formatted as an empty string.
  format?: (
    value: FieldValue | undefined | (null extends FieldValue ? "" : never),
    name: string,
  ) => InputValue;
  // Blur writes the formatted value directly to the field.
  formatOnBlur?: [InputValue] extends [FieldValue | undefined] ? boolean : false;
  initialValue?: FieldValue;
  isEqual?: (a: FieldValue | undefined, b: FieldValue | undefined) => boolean;
  multiple?: boolean;
  // Checkboxes and radios also parse the stored value to determine checked.
  parse?: (
    value: InputValue | FieldValue | undefined,
    name: string,
  ) => FieldValue | undefined;
  type?: string;
  validate?: FieldValidator<FieldValue | undefined>;
  validateFields?: string[];
  value?: any;
}

export interface UseFieldConfig<FieldValue = any, InputValue = FieldValue>
  extends UseFieldAutoConfig<FieldValue, InputValue> {
  subscription?: FieldSubscription;
}

export interface FieldProps<
  FieldValue = any,
  T = any,
  _FormValues = Record<string, any>,
> extends UseFieldConfig,
    Omit<RenderableProps<FieldRenderProps<FieldValue, T>>, "children"> {
  name: string;
  children?: RenderableProps<FieldRenderProps<FieldValue, T>>["children"];
  input?: Partial<FieldInputProps<FieldValue, T>>; // Allow overriding input props
  [key: string]: any; // Allow additional props for HTML elements
}

export interface UseFormStateParams<FormValues = Record<string, any>> {
  onChange?: (formState: FormState<FormValues>) => void;
  subscription?: FormSubscription;
}

export interface FormSpyProps<FormValues = Record<string, any>>
  extends UseFormStateParams<FormValues>,
    RenderableProps<FormSpyRenderProps<FormValues>> {}

export interface FormSpyPropsWithForm<FormValues = Record<string, any>>
  extends FormSpyProps<FormValues> {
  reactFinalForm: FormApi<FormValues>;
}
