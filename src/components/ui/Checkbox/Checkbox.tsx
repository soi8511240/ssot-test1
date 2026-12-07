import { Checkbox as CheckboxPrimitive } from "radix-ui";
import * as React from "react";

import { Icon } from "@/components/ui/Icon/Icon";
import { cn } from "@/lib/utils";
import styles from "./Checkbox.module.css";

type CheckboxGroupProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "value" | "onChange"
> & {
  defaultValue?: string[];
  value?: string[];
  onValueChange?: (value: string[]) => void;
};
type CheckboxRootProps = React.ComponentProps<typeof CheckboxPrimitive.Root>;

type CheckboxProps = CheckboxRootProps & {
  label?: React.ReactNode;
  wrapperClassName?: string;
  labelClassName?: string;
  children?: React.ReactNode;
};

type CheckboxContextValue = {
  rootProps: CheckboxRootProps;
  itemClassName?: string;
  labelClassName?: string;
};

type CheckboxGroupContextValue = {
  value: string[];
  onItemCheckedChange: (itemValue: string, checked: boolean) => void;
};

const CheckboxContext = React.createContext<CheckboxContextValue | null>(null);
const CheckboxGroupContext =
  React.createContext<CheckboxGroupContextValue | null>(null);

function CheckboxGroup({
  className,
  defaultValue,
  onValueChange,
  value,
  ...props
}: CheckboxGroupProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? []);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const handleItemCheckedChange = React.useCallback(
    (itemValue: string, checked: boolean) => {
      const nextValue = checked
        ? currentValue.includes(itemValue)
          ? currentValue
          : [...currentValue, itemValue]
        : currentValue.filter((candidate) => candidate !== itemValue);

      if (!isControlled) {
        setInternalValue(nextValue);
      }

      onValueChange?.(nextValue);
    },
    [currentValue, isControlled, onValueChange]
  );

  return (
    <CheckboxGroupContext.Provider
      value={{
        value: currentValue,
        onItemCheckedChange: handleItemCheckedChange,
      }}
    >
      <div
        data-slot="checkbox-group"
        className={cn(styles.checkboxGroup, className)}
        {...props}
      />
    </CheckboxGroupContext.Provider>
  );
}

/** 20px 체크 상자 (Figma Checkbox). 체크되면 12px 체크, indeterminate면 빼기 표시 */
const CheckboxItem = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxRootProps
>(({ className, ...props }, ref) => {
  const context = React.useContext(CheckboxContext);
  const rootProps = context?.rootProps;
  const checked = props.checked ?? rootProps?.checked;

  return (
    <CheckboxPrimitive.Root
      ref={ref}
      data-slot="checkbox"
      className={cn(styles.checkboxRoot, context?.itemClassName, className)}
      {...rootProps}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className={styles.checkboxIndicator}
      >
        <Icon
          name={checked === "indeterminate" ? "minus" : "check-line"}
          size={12}
          aria-hidden="true"
          focusable="false"
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
});

CheckboxItem.displayName = "CheckboxItem";

function CheckboxLabel({
  className,
  children,
}: React.HTMLAttributes<HTMLDivElement>) {
  const context = React.useContext(CheckboxContext);

  return (
    <div
      data-slot="checkbox-label"
      className={cn(styles.checkboxLabel, context?.labelClassName, className)}
    >
      {children}
    </div>
  );
}

type CheckboxComponent = React.ForwardRefExoticComponent<
  CheckboxProps &
    React.RefAttributes<React.ElementRef<typeof CheckboxPrimitive.Root>>
> & {
  Item: typeof CheckboxItem;
  Label: typeof CheckboxLabel;
  item: typeof CheckboxItem;
  label: typeof CheckboxLabel;
};

const CheckboxBase = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(
  (
    {
      children,
      className,
      checked,
      defaultChecked,
      disabled,
      label,
      labelClassName,
      onCheckedChange,
      value,
      wrapperClassName,
      ...props
    },
    ref
  ) => {
    const group = React.useContext(CheckboxGroupContext);
    const groupedValue = typeof value === "string" ? value : undefined;
    const isGrouped = Boolean(group && groupedValue);
    const currentChecked =
      group && groupedValue ? group.value.includes(groupedValue) : checked;

    const handleCheckedChange = React.useCallback(
      (nextChecked: boolean | "indeterminate") => {
        if (group && groupedValue) {
          group.onItemCheckedChange(groupedValue, nextChecked === true);
        }

        onCheckedChange?.(nextChecked);
      },
      [group, groupedValue, onCheckedChange]
    );

    const contextValue = React.useMemo(
      () => ({
        rootProps: {
          checked: currentChecked,
          defaultChecked: isGrouped ? undefined : defaultChecked,
          disabled,
          onCheckedChange: handleCheckedChange,
          value,
          ...props,
        },
        itemClassName: className,
        labelClassName,
      }),
      [
        className,
        currentChecked,
        defaultChecked,
        disabled,
        handleCheckedChange,
        isGrouped,
        labelClassName,
        props,
        value,
      ]
    );

    const content = children ?? (
      <>
        <CheckboxItem ref={ref} />
        {label ? <CheckboxLabel>{label}</CheckboxLabel> : null}
      </>
    );

    return (
      <CheckboxContext.Provider value={contextValue}>
        <label
          data-slot="checkbox-field"
          className={cn(
            styles.checkboxField,
            disabled && styles.checkboxFieldDisabled,
            wrapperClassName
          )}
        >
          {content}
        </label>
      </CheckboxContext.Provider>
    );
  }
);

CheckboxBase.displayName = "Checkbox";

const Checkbox = Object.assign(CheckboxBase, {
  Item: CheckboxItem,
  Label: CheckboxLabel,
  item: CheckboxItem,
  label: CheckboxLabel,
}) as CheckboxComponent;

export { Checkbox, CheckboxGroup };
