import * as React from "react";

import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import styles from "./Composer.module.css";

// Figma Composer (Patterns 8:860): 첨부 · 입력 · 음성 · 전송
// state=active(입력 중)는 Prop이 아니라 값이 있으면 자동으로 전송 버튼이 켜집니다. (docs/component_token.md 7.1)
type ComposerProps = Omit<
  React.ComponentProps<"form">,
  "onSubmit" | "children" | "defaultValue"
> & {
  /** 입력값 (제어형). 없으면 내부 상태로 동작합니다. */
  value?: string;
  /** 처음 입력값 (비제어형) */
  defaultValue?: string;
  /** 입력값이 바뀔 때 */
  onValueChange?: (value: string) => void;
  /** Enter 또는 전송 버튼. 앞뒤 공백을 뺀 값이 비어 있으면 호출되지 않습니다. */
  onSubmit?: (value: string) => void;
  /** 입력 안내 문구 (Figma `placeholder`) */
  placeholder?: string;
  /** 입력칸의 접근성 이름 (화면에 보이지 않음) */
  label?: string;
  /** 첨부(+) 버튼을 눌렀을 때 */
  onAttach?: () => void;
  /** 음성 버튼을 눌렀을 때 */
  onVoice?: () => void;
  /** 첨부 버튼 aria-label */
  attachLabel?: string;
  /** 음성 버튼 aria-label */
  voiceLabel?: string;
  /** 전송 버튼 aria-label */
  submitLabel?: string;
  /** 입력·버튼 전체 비활성 */
  disabled?: boolean;
};

function Composer({
  className,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onSubmit,
  placeholder = "어떤 도움을 드릴까요?",
  label = "메시지 입력",
  onAttach,
  onVoice,
  attachLabel = "파일 첨부",
  voiceLabel = "음성으로 입력",
  submitLabel = "전송",
  disabled = false,
  ...props
}: ComposerProps) {
  const [innerValue, setInnerValue] = React.useState(defaultValue);
  const isControlled = valueProp !== undefined;
  const value = isControlled ? valueProp : innerValue;
  const canSubmit = !disabled && value.trim().length > 0;

  const handleChangeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setInnerValue(event.target.value);
    onValueChange?.(event.target.value);
  };

  const handleSubmitForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;
    onSubmit?.(value.trim());
    if (!isControlled) setInnerValue("");
  };

  // 한글 조합 중 Enter는 글자 확정용이므로 제출하지 않습니다.
  const handleKeyDownInput = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && event.nativeEvent.isComposing) {
      event.preventDefault();
    }
  };

  return (
    <form
      data-slot="composer"
      data-filled={value.length > 0 ? true : undefined}
      className={cn(styles.composer, className)}
      onSubmit={handleSubmitForm}
      {...props}
    >
      <Button
        iconOnly
        icon="add"
        variant="ghost"
        size="md"
        shape="round"
        aria-label={attachLabel}
        disabled={disabled}
        onClick={onAttach}
      />
      <input
        type="text"
        className={styles.input}
        value={value}
        placeholder={placeholder}
        aria-label={label}
        disabled={disabled}
        autoComplete="off"
        onChange={handleChangeInput}
        onKeyDown={handleKeyDownInput}
      />
      <Button
        iconOnly
        icon="mic"
        variant="ghost"
        size="md"
        shape="round"
        aria-label={voiceLabel}
        disabled={disabled}
        onClick={onVoice}
      />
      <Button
        type="submit"
        iconOnly
        icon="arrow-up"
        variant="solid"
        size="md"
        shape="round"
        aria-label={submitLabel}
        disabled={!canSubmit}
      />
    </form>
  );
}

export { Composer };
export type { ComposerProps };
