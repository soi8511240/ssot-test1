import { cva, type VariantProps } from "class-variance-authority";
import { Icon } from "@/components/ui/Icon/Icon";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover/Popover";
import { Select as SelectPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./Select.module.css";

// Figma Select (Primitives 2008:1703): 트리거만 디자인이 있음 (높이 32). 펼쳐지는 목록은 디자인이 없어 기존 모양 유지
// Figma state: focused → :focus-visible·열림, filled → 값이 있으면 자동, error → invalid, disabled → disabled, readonly → readOnly
const selectTriggerVariants = cva(styles.trigger, {
  variants: {
    // 화살표를 별도 칸으로 분리한 모양 (Figma에 없음, 기존 기능 유지)
    variant: {
      attached: styles.variantAttached,
    },
  },
});

type SelectRootProps = React.ComponentProps<typeof SelectPrimitive.Root>;
type SelectGroupProps = React.ComponentProps<typeof SelectPrimitive.Group>;
type SelectValueProps = React.ComponentProps<typeof SelectPrimitive.Value>;
type SelectTriggerProps = React.ComponentProps<typeof SelectPrimitive.Trigger> &
  VariantProps<typeof selectTriggerVariants> & {
    /** 상자 안 왼쪽 레이블. 주면 aria-labelledby로 트리거 이름이 됨 */
    label?: React.ReactNode;
    /** 오류 상태 (Figma state=error). 생략하면 Select(Root)의 invalid를 따름 */
    invalid?: boolean;
  };
type SelectContentProps = React.ComponentProps<typeof SelectPrimitive.Content>;
type SelectLabelProps = React.ComponentProps<typeof SelectPrimitive.Label>;
type SelectItemProps = React.ComponentProps<typeof SelectPrimitive.Item>;
type SelectSeparatorProps = React.ComponentProps<
  typeof SelectPrimitive.Separator
>;
type SelectScrollUpButtonProps = React.ComponentProps<
  typeof SelectPrimitive.ScrollUpButton
>;
type SelectScrollDownButtonProps = React.ComponentProps<
  typeof SelectPrimitive.ScrollDownButton
>;

type SelectResetProps = {
  /** 선택 값이 있을 때만 트리거 우측에 리셋 버튼을 표시 */
  resetEnabled?: boolean;
  /** 리셋 시 값. 기본값은 `undefined`(placeholder 표시) */
  resetValue?: string | undefined;
  /** 리셋 클릭 콜백 (리셋될 값 전달) */
  onResetValue?: (nextValue: string | undefined) => void;
  /** 접근성용 라벨 */
  resetLabel?: string;
};

type SelectStateProps = {
  /** 읽기전용: 값은 보이지만 목록이 열리지 않고 값을 바꿀 수 없음 (포커스는 가능) */
  readOnly?: boolean;
  /** 오류 상태 (Figma state=error). 트리거에 aria-invalid가 붙음 */
  invalid?: boolean;
};

type SelectProps = SelectRootProps & SelectResetProps & SelectStateProps;

type SelectResetContextValue = {
  resetEnabled: boolean;
  hasValue: boolean;
  resetValue: string | undefined;
  disabled?: boolean;
  resetLabel: string;
  reset: () => void;
  readOnly: boolean;
  invalid: boolean;
};

const SelectResetContext =
  React.createContext<SelectResetContextValue | null>(null);

function useSelectResetContext() {
  return React.useContext(SelectResetContext);
}

function Select({
  resetEnabled = false,
  resetValue = undefined,
  onResetValue,
  resetLabel = "리셋",
  readOnly = false,
  invalid = false,
  ...props
}: SelectProps) {
  const {
    value: valueProp,
    defaultValue,
    onValueChange,
    disabled,
    open: openProp,
    onOpenChange,
    ...rootProps
  } = props;

  const isControlled = valueProp !== undefined;
  const [internalValue, setInternalValue] = React.useState<
    string | undefined
  >(() => defaultValue);

  React.useEffect(() => {
    if (isControlled) return;
    setInternalValue(defaultValue);
  }, [defaultValue, isControlled]);

  const resolvedValue = isControlled ? valueProp : internalValue;

  const handleValueChange = React.useCallback(
    (next: string) => {
      // 읽기전용이면 닫힌 트리거에서 글자로 고르는 동작도 막습니다.
      if (readOnly) return;
      if (!isControlled) setInternalValue(next);
      onValueChange?.(next);
    },
    [isControlled, onValueChange, readOnly]
  );

  const handleReset = React.useCallback(() => {
    // clear => placeholder 표시를 위해 default는 undefined.
    if (!isControlled) setInternalValue(resetValue);
    onResetValue?.(resetValue);
    if (resetValue !== undefined) onValueChange?.(resetValue);
  }, [isControlled, onResetValue, onValueChange, resetValue]);

  const hasValue = resolvedValue != null && resolvedValue !== "";

  const ctxValue: SelectResetContextValue = {
    resetEnabled,
    hasValue,
    resetValue,
    disabled,
    resetLabel,
    reset: handleReset,
    readOnly,
    invalid,
  };

  return (
    <SelectResetContext.Provider value={ctxValue}>
      <SelectPrimitive.Root
        data-slot="select"
        {...rootProps}
        disabled={disabled}
        value={resolvedValue}
        onValueChange={handleValueChange}
        // 읽기전용이면 목록을 열지 않습니다.
        open={readOnly ? false : openProp}
        onOpenChange={(next) => {
          if (readOnly) return;
          onOpenChange?.(next);
        }}
      />
    </SelectResetContext.Provider>
  );
}

function SelectGroup({ ...props }: SelectGroupProps) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectValue({ className, ...props }: SelectValueProps) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn(styles.value, className)}
      {...props}
    />
  );
}

/** 트리거 안 리셋 버튼. 트리거(button) 안이라 span으로 두고 포인터로만 동작합니다 (Tab 순서에 넣지 않음). */
function SelectResetButton({
  label,
  onReset,
}: {
  label: string;
  onReset: () => void;
}) {
  return (
    <span
      role="button"
      tabIndex={-1}
      aria-label={label}
      data-slot="select-reset"
      className={styles.resetButton}
      onPointerDown={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onReset();
      }}
    >
      <Icon name="cross-circle" size="xs" aria-hidden />
    </span>
  );
}

function SelectTrigger({
  className,
  variant,
  label,
  invalid: invalidProp,
  children,
  disabled: triggerDisabled,
  ...props
}: SelectTriggerProps) {
  const ctx = useSelectResetContext();
  const labelId = React.useId();
  const hasLabel = label != null && label !== "";
  const effectiveDisabled = triggerDisabled ?? ctx?.disabled;
  const isReadOnly = Boolean(ctx?.readOnly);
  const isInvalid = invalidProp ?? Boolean(ctx?.invalid);
  const showResetButton = Boolean(
    ctx?.resetEnabled && ctx?.hasValue && !effectiveDisabled && !isReadOnly
  );

  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-readonly={isReadOnly ? "" : undefined}
      aria-readonly={isReadOnly || undefined}
      aria-invalid={isInvalid || undefined}
      aria-labelledby={hasLabel ? labelId : undefined}
      className={cn(selectTriggerVariants({ variant }), className)}
      disabled={triggerDisabled}
      {...props}
    >
      {hasLabel ? (
        <span id={labelId} className={styles.triggerLabel}>
          {label}
        </span>
      ) : null}
      {children}
      <span className={styles.triggerRight} data-slot="select-trigger-right">
        {showResetButton ? (
          <SelectResetButton
            label={ctx?.resetLabel ?? "리셋"}
            onReset={() => ctx?.reset()}
          />
        ) : null}
        <SelectPrimitive.Icon className={styles.triggerIcon}>
          <Icon name="chevron-down" size="xs" aria-hidden />
        </SelectPrimitive.Icon>
      </span>
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({
  className,
  children,
  position = "popper",
  align = "start",
  side = "bottom",
  ...props
}: SelectContentProps) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        className={cn(
          styles.content,
          position === "popper" && styles.contentPopper,
          className
        )}
        position={position}
        align={align}
        side={side}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          className={cn(
            styles.viewport,
            position === "popper" && styles.viewportPopper
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({ className, ...props }: SelectLabelProps) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn(styles.label, className)}
      {...props}
    />
  );
}

function SelectItem({ className, children, ...props }: SelectItemProps) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(styles.item, className)}
      {...props}
    >
      <span data-slot="select-item-indicator" className={styles.itemIndicator}>
        <SelectPrimitive.ItemIndicator>
          <Icon name="check" size="xs" aria-hidden />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn(styles.separator, className)}
      {...props}
    />
  );
}

function SelectScrollUpButton({
  className,
  ...props
}: SelectScrollUpButtonProps) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(styles.scrollButton, className)}
      {...props}
    >
      <Icon name="chevron-up" size="xs" aria-hidden className="text-icon-subtle" />
    </SelectPrimitive.ScrollUpButton>
  );
}

function SelectScrollDownButton({
  className,
  ...props
}: SelectScrollDownButtonProps) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(styles.scrollButton, className)}
      {...props}
    >
      <Icon name="chevron-down" size="xs" aria-hidden className="text-icon-subtle" />
    </SelectPrimitive.ScrollDownButton>
  );
}

interface SelectOption {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
}

type SelectSimpleOptions = Omit<SelectRootProps, "children"> &
  VariantProps<typeof selectTriggerVariants> &
  SelectStateProps & {
    /** 상자 안 왼쪽 레이블 (SelectTrigger label과 같음) */
    label?: React.ReactNode;
    options: SelectOption[];
    placeholder?: string;
    triggerClassName?: string;
    contentClassName?: string;
    /** 라벨+트리거 래퍼 */
    className?: string;
    /** 트리거·라벨 연결용 (미지정 시 useId) */
    id?: string;
  };

/** 옵션 외의 `<div>` 속성은 바깥 묶음에 그대로 전달 */
type SelectSimpleProps = SelectSimpleOptions &
  Omit<React.ComponentProps<"div">, keyof SelectSimpleOptions | "children">;

type SelectMultipleOptions = VariantProps<typeof selectTriggerVariants> & {
  options: SelectOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (nextValue: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  /** 오류 상태 (Figma state=error). 트리거에 aria-invalid가 붙음 */
  invalid?: boolean;
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
  id?: string;
  label?: React.ReactNode;
  resetEnabled?: boolean;
  resetLabel?: string;
};

/** 옵션 외의 `<div>` 속성은 바깥 묶음에 그대로 전달 */
type SelectMultipleProps = SelectMultipleOptions &
  Omit<React.ComponentProps<"div">, keyof SelectMultipleOptions | "children">;

function SelectMultiple({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "선택",
  disabled = false,
  invalid = false,
  className,
  triggerClassName,
  contentClassName,
  id: idProp,
  label,
  variant,
  resetEnabled = false,
  resetLabel = "리셋",
  ...props
}: SelectMultipleProps) {
  const [open, setOpen] = React.useState(false);
  const [internalValue, setInternalValue] = React.useState<string[]>(
    defaultValue ?? []
  );
  const isControlled = value !== undefined;
  const selectedValues = isControlled ? value : internalValue;
  const uid = React.useId();
  const triggerId = idProp ?? uid;
  const selectedSet = React.useMemo(() => new Set(selectedValues), [selectedValues]);

  React.useEffect(() => {
    if (!isControlled) {
      setInternalValue(defaultValue ?? []);
    }
  }, [defaultValue, isControlled]);

  const setNextValue = React.useCallback(
    (nextValue: string[]) => {
      if (!isControlled) setInternalValue(nextValue);
      onValueChange?.(nextValue);
    },
    [isControlled, onValueChange]
  );

  const handleToggle = React.useCallback(
    (target: string) => {
      if (disabled) return;
      const exists = selectedSet.has(target);
      const nextValue = exists
        ? selectedValues.filter((candidate) => candidate !== target)
        : [...selectedValues, target];
      setNextValue(nextValue);
    },
    [disabled, selectedSet, selectedValues, setNextValue]
  );

  const selectedLabels = options
    .filter((option) => selectedSet.has(option.value))
    .map((option) => option.label)
    .filter((label): label is string => typeof label === "string");

  const triggerText =
    selectedLabels.length === 0 ? placeholder : selectedLabels.join(", ");

  const hasValue = selectedValues.length > 0;

  return (
    <div
      data-slot="select-multiple"
      className={cn(
        "flex w-full min-w-0 flex-row flex-wrap items-center gap-2",
        className
      )}
      {...props}
    >
      {label != null && label !== "" ? (
        <label
          htmlFor={triggerId}
          className="shrink-0 text-label-md-regular text-text-primary"
        >
          {label}
        </label>
      ) : null}
      <div className="min-w-0 flex-1">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button
              id={triggerId}
              type="button"
              disabled={disabled}
              aria-invalid={invalid || undefined}
              className={cn(
                selectTriggerVariants({ variant }),
                styles.multiTrigger,
                selectedLabels.length === 0 && styles.multiTriggerPlaceholder,
                triggerClassName
              )}
            >
              <span className={styles.value}>
                <span className={styles.multiValueText}>{triggerText}</span>
              </span>
              <span className={styles.triggerRight}>
                {resetEnabled && hasValue && !disabled ? (
                  <SelectResetButton
                    label={resetLabel}
                    onReset={() => setNextValue([])}
                  />
                ) : null}
                {hasValue ? (
                  <span className={styles.multiCount}>{selectedValues.length}개</span>
                ) : null}
                <span className={styles.triggerIcon}>
                  <Icon name="chevron-down" size="xs" aria-hidden />
                </span>
              </span>
            </button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            side="bottom"
            className={cn(styles.multiContent, contentClassName)}
          >
            <div className={styles.multiList}>
              {options.map((option) => {
                const checked = selectedSet.has(option.value);
                return (
                  <button
                    key={option.value}
                    type="button"
                    className={cn(
                      styles.multiItem,
                      checked && styles.multiItemChecked
                    )}
                    aria-pressed={checked}
                    onClick={() => handleToggle(option.value)}
                    disabled={option.disabled}
                  >
                    <span>{option.label}</span>
                    <span className={styles.multiItemIndicator} aria-hidden="true">
                      {checked ? <Icon name="check" size="xs" /> : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}

/**
 * label + options만 넘기면 트리거·목록을 한 번에 구성합니다. (한 줄 폼용)
 *
 * @example
 * <SelectSimple label="상태" options={statusOptions} placeholder="선택" defaultValue="pending" />
 */
function SelectSimple({
  label,
  options,
  placeholder,
  triggerClassName,
  contentClassName,
  variant,
  className,
  id: idProp,
  // Select(Root)로 보낼 값. 나머지는 바깥 div로
  value,
  defaultValue,
  onValueChange,
  open,
  defaultOpen,
  onOpenChange,
  dir,
  name,
  autoComplete,
  disabled,
  required,
  form,
  readOnly,
  invalid,
  ...props
}: SelectSimpleProps) {
  const uid = React.useId();
  const triggerId = idProp ?? uid;

  return (
    <div
      data-slot="select-simple"
      className={cn("w-full min-w-0", className)}
      {...props}
    >
      <Select
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
        dir={dir}
        name={name}
        autoComplete={autoComplete}
        disabled={disabled}
        required={required}
        form={form}
        readOnly={readOnly}
        invalid={invalid}
      >
        <SelectTrigger
          id={triggerId}
          label={label}
          variant={variant}
          className={triggerClassName}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className={contentClassName}>
          {options.map((opt) => (
            <SelectItem
              key={opt.value}
              value={opt.value}
              disabled={opt.disabled}
            >
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectSimple,
  SelectMultiple,
  SelectTrigger,
  SelectValue,
};
export type {
  SelectContentProps,
  SelectGroupProps,
  SelectItemProps,
  SelectLabelProps,
  SelectMultipleProps,
  SelectOption,
  SelectProps,
  SelectScrollDownButtonProps,
  SelectScrollUpButtonProps,
  SelectSeparatorProps,
  SelectSimpleProps,
  SelectTriggerProps,
  SelectValueProps,
};
