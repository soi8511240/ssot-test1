import * as React from "react";

import { cn } from "@/lib/utils";
import { Avatar, Icon } from "@/components/ui";
import styles from "./UserProfile.module.css";

// Figma UserProfile (Patterns 81:1565): GNB 오른쪽 사용자 메뉴 버튼. Avatar + 이름 + chevron-down, state default·hover
// 펼쳐지는 메뉴는 포함하지 않습니다. aria-haspopup·aria-expanded는 사용하는 쪽에서 넘깁니다.
type UserProfileProps = Omit<React.ComponentProps<"button">, "children"> & {
  /** 사용자 이름 (Figma name). 예: "이생명 FC" */
  name: string;
  /** 아바타 사진 주소. 없으면 avatarInitial로 이니셜 아바타 */
  avatarSrc?: string;
  /** 사진이 없을 때 이니셜 글자. 예: "이" */
  avatarInitial?: string;
};

function UserProfile({
  className,
  name,
  avatarSrc,
  avatarInitial,
  type = "button",
  ...props
}: UserProfileProps) {
  return (
    <button
      data-slot="user-profile"
      className={cn(styles.userProfile, className)}
      type={type}
      {...props}
    >
      {/* 이름이 옆에 보이므로 아바타는 장식(alt 없음) */}
      <Avatar src={avatarSrc} initial={avatarInitial} />
      <span className={styles.info}>
        <span className={styles.name}>{name}</span>
        <Icon name="chevron-down" size="xs" aria-hidden />
      </span>
    </button>
  );
}

export { UserProfile };
export type { UserProfileProps };
