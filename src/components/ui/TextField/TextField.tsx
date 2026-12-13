import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { Button } from "@/components/ui/Button/Button";
import { Icon } from "@/components/ui/Icon/Icon";
import { Textarea, type TextareaProps } from "@/components/ui/TextArea/Textarea";
import { cn } from "@/lib/utils";
import styles from "./TextField.module.css";

// Figma TextField (Primitives 2008:1702): type basic·suffix·search × state 6종, 높이 32
// - Figma type은 Prop이 아니라 조합으로 정합니다: suffix를 주면 suffix 모양, search를 주면 search 모양
// - Figma state: focused → :focus-within, filled → 값이 있으면 자동, error → invalid, disabled → disabled, readonly → readOnly

type TextFieldResetProps = {
  /** 리셋 버튼 표시 여부 (값이 있고 disabled·readOnly가 아닐 때만 보임) */
  resetEnabled?: boolean;
  /** 리셋 시 설정할 값 (기본: 빈 문자열) */
  resetValue?: string;
  /** 리셋 버튼 클릭 시 콜백 (리셋될 값 전달) */
  onResetValue?: (nextValue: string) => void;
  /** 리셋 버튼 읽기 이름 */
  resetLabel?: string;
};

type TextFieldOwnProps = {
  /** 상자 안 왼쪽 레이블. 주면 <label htmlFor>로 입력창과 연결. 없으면 aria-label 등으로 읽기 이름을 줌 */
  label?: React.ReactNode;
  /** 값 뒤 단위 글자 (Figma type=suffix). 주면 값이 오른쪽 정렬됨 */
  suffix?: React.ReactNode;
  /** 오른쪽 검색 아이콘 (Figma type=search) */
  search?: boolean;
  /** 오류 상태 (Figma state=error). aria-invalid도 함께 붙음 */
  invalid?: boolean;
};

type TextFieldProps = React.ComponentProps<"input"> &
  TextFieldResetProps &
  TextFieldOwnProps;

function normalizeInputValue(v: unknown): string {
  if (v === null || v === undefined) return "";
  if (Array.isArray(v)) return v.join("");
  return String(v);
}

const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  function TextFieldImpl(
    {
      className,
      type,
      resetEnabled,
      resetValue = "",
      onResetValue,
      resetLabel = "리셋",
      label,
      suffix,
      search = false,
      invalid,
      id,
      disabled,
      readOnly,
      value,
      defaultValue,
      onChange,
      "aria-invalid": ariaInvalid,
      ...props
    },
    ref
  ) {
    const internalRef = React.useRef<HTMLInputElement | null>(null);
    const generatedId = React.useId();
    const inputId = id ?? (label != null ? generatedId : undefined);
    const dataSlot = (props as { "data-slot"?: string })["data-slot"];
    const isInGroup = dataSlot === "input-group-control";
    const [uncontrolledValue, setUncontrolledValue] = React.useState(() =>
      normalizeInputValue(defaultValue)
    );

    const setRefs = React.useCallback(
      (node: HTMLInputElement | null) => {
        internalRef.current = node;

        if (!ref) return;
        if (typeof ref === "function") ref(node);
        else (ref as React.MutableRefObject<HTMLInputElement | null>).current =
          node;
      },
      [ref]
    );

    const isControlled = value !== undefined;
    const controlledValue = isControlled ? normalizeInputValue(value) : "";

    // uncontrolled input은 onChange에서 값을 갱신해 리셋 버튼 표시 조건을 맞춥니다.
    React.useEffect(() => {
      if (isControlled) return;
      setUncontrolledValue(normalizeInputValue(defaultValue));
    }, [defaultValue, isControlled]);

    const handleReset = React.useCallback(
      (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        e.stopPropagation();

        const el = internalRef.current;
        if (!el) return;

        // el.value = ... 로 넣으면 React가 값 변경을 감지하지 못해
        // 제어형 input에서 onChange가 호출되지 않습니다.
        // 브라우저 기본 setter로 값을 넣은 뒤 input 이벤트를 보내야 onChange가 호출됩니다.
        const nativeValueSetter = Object.getOwnPropertyDescriptor(
          HTMLInputElement.prototype,
          "value"
        )?.set;
        nativeValueSetter?.call(el, resetValue);
        if (!isControlled) setUncontrolledValue(resetValue);

        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.focus();

        onResetValue?.(resetValue);
      },
      [isControlled, onResetValue, resetValue]
    );

    const handleChange = React.useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!isControlled) setUncontrolledValue(e.target.value);
        onChange?.(e);
      },
      [isControlled, onChange]
    );

    const hasValue = isControlled
      ? controlledValue !== ""
      : uncontrolledValue !== "";

    const showResetButton =
      Boolean(resetEnabled) && !disabled && !readOnly && hasValue;
    const hasSuffix = suffix != null && suffix !== "";

    return (
      <div
        className={cn(isInGroup ? styles.groupInnerWrapper : styles.field, className)}
        data-slot="text-field"
        data-suffix={hasSuffix ? "" : undefined}
        data-search={search ? "" : undefined}
      >
        {label != null ? (
          <label htmlFor={inputId} className={styles.label}>
            {label}
          </label>
        ) : null}
        <input
          ref={setRefs}
          id={inputId}
          type={type}
          data-slot="text-field-input"
          className={styles.control}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={invalid ? true : ariaInvalid}
          {...(isControlled ? { value } : { defaultValue })}
          onChange={handleChange}
          {...props}
        />
        {showResetButton ? (
          <button
            type="button"
            aria-label={resetLabel}
            className={styles.resetButton}
            onClick={handleReset}
          >
            <Icon name="cross-circle" size="xs" aria-hidden />
          </button>
        ) : null}
        {hasSuffix ? <span className={styles.suffix}>{suffix}</span> : null}
        {search ? (
          <Icon
            name="search"
            size="xs"
            aria-hidden
            className={styles.searchIcon}
          />
        ) : null}
      </div>
    );
  }
);
TextField.displayName = "TextField";

// ─── TextFieldGroup: 입력 칸 앞뒤·위아래에 글자·버튼을 붙이는 묶음 ─────────────

const textFieldGroupVariants = cva(styles.group, {
  variants: {
    variant: {
      default: styles.variantDefault,
      attached: styles.variantAttached,
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

type TextFieldGroupProps = React.ComponentProps<"div"> &
  VariantProps<typeof textFieldGroupVariants>;

function TextFieldGroup({
  className,
  variant = "default",
  ...props
}: TextFieldGroupProps) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(textFieldGroupVariants({ variant }), className)}
      {...props}
    />
  );
}

const textFieldGroupAddonVariants = cva(styles.groupAddon, {
  variants: {
    align: {
      "inline-start": styles.alignInlineStart,
      "inline-end": styles.alignInlineEnd,
      "block-start": styles.alignBlockStart,
      "block-end": styles.alignBlockEnd,
    },
  },
  defaultVariants: {
    align: "inline-start",
  },
});

type TextFieldGroupAddonProps = React.ComponentProps<"div"> &
  VariantProps<typeof textFieldGroupAddonVariants>;

function TextFieldGroupAddon({
  className,
  align = "inline-start",
  onClick,
  ...props
}: TextFieldGroupAddonProps) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(textFieldGroupAddonVariants({ align }), className)}
      {...props}
      onClick={(e) => {
        // 밖에서 넘긴 onClick을 먼저 부르고, preventDefault 했으면 입력창 포커스를 하지 않습니다.
        onClick?.(e);
        if (e.defaultPrevented) return;
        if ((e.target as HTMLElement).closest("button")) {
          return;
        }
        e.currentTarget.parentElement
          ?.querySelector<HTMLInputElement | HTMLTextAreaElement>(
            'input, textarea, [data-slot="input-group-control"]'
          )
          ?.focus();
      }}
    />
  );
}

type TextFieldGroupButtonProps = React.ComponentProps<typeof Button>;

function TextFieldGroupButton({
  className,
  type = "button",
  ...props
}: TextFieldGroupButtonProps) {
  return <Button className={className} type={type} {...props} />;
}

type TextFieldGroupTextProps = React.ComponentProps<"span">;

function TextFieldGroupText({ className, ...props }: TextFieldGroupTextProps) {
  return <span className={cn(styles.groupText, className)} {...props} />;
}

type TextFieldGroupInputProps = TextFieldProps;

const TextFieldGroupInput = React.forwardRef<
  HTMLInputElement,
  TextFieldGroupInputProps
>(function TextFieldGroupInputImpl({ className, ...props }, ref) {
  return (
    <TextField
      ref={ref}
      // InputStepper.module.css 등이 이 data-slot 이름을 참조합니다.
      data-slot="input-group-control"
      className={cn(styles.groupControl, className)}
      {...props}
    />
  );
});
TextFieldGroupInput.displayName = "TextFieldGroupInput";

type TextFieldGroupTextareaProps = TextareaProps;

function TextFieldGroupTextarea({
  className,
  ...props
}: TextFieldGroupTextareaProps) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(styles.groupControl, styles.groupTextarea, className)}
      {...props}
    />
  );
}

export {
  TextField,
  TextFieldGroup,
  TextFieldGroupAddon,
  TextFieldGroupButton,
  TextFieldGroupInput,
  TextFieldGroupText,
  TextFieldGroupTextarea,
};
export type {
  TextFieldGroupAddonProps,
  TextFieldGroupButtonProps,
  TextFieldGroupInputProps,
  TextFieldGroupProps,
  TextFieldGroupTextareaProps,
  TextFieldGroupTextProps,
  TextFieldProps,
};
export default TextField;
