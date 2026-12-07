import * as React from "react";

import { cn } from "@/lib/utils";
import styles from "./Avatar.module.css";

// Figma Avatar (Primitives 11:1432): type initial · image
// Figma `type`은 HTML 속성과 겹치지 않도록 Prop으로 두지 않고, `src`가 있으면 image, 없으면 initial로 그립니다.
type AvatarProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** 이니셜 글자 (Figma `initial`, 예: "이"). `src`가 없을 때 표시 */
  initial?: string;
  /** 사진 주소. 있으면 Figma type=image */
  src?: string;
  /**
   * 대체 텍스트 (예: "이영희"). image는 `<img alt>`, initial은 화면에 숨긴 글자로 읽힙니다.
   * 옆에 이름이 함께 보이면 비워 둡니다(장식).
   */
  alt?: string;
};

function Avatar({ className, initial, src, alt, ...props }: AvatarProps) {
  const isImage = Boolean(src);

  return (
    <span
      data-slot="avatar"
      data-type={isImage ? "image" : "initial"}
      className={cn(
        styles.avatar,
        isImage ? styles.typeImage : styles.typeInitial,
        className,
      )}
      {...props}
    >
      {isImage ? (
        <img src={src} alt={alt ?? ""} className={styles.image} />
      ) : (
        <>
          <span aria-hidden={alt ? true : undefined}>{initial}</span>
          {alt ? <span className={styles.srOnly}>{alt}</span> : null}
        </>
      )}
    </span>
  );
}

export { Avatar };
export type { AvatarProps };
