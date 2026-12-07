import * as React from "react";

import { cn } from "@/lib/utils";
import customerManSuit from "@/assets/images/customer-man-suit.png";
import customerWomanCasual from "@/assets/images/customer-woman-casual.png";
import customerWomanSuit from "@/assets/images/customer-woman-suit.png";
import styles from "./CustomerAvatar.module.css";

type CustomerAvatarGender = "woman" | "man";
type CustomerAvatarOutfit = "suit" | "casual";

// Figma CustomerAvatar (Primitives 88:4469): gender × outfit. man + casual은 Figma에 없어 man + suit로 그립니다.
type CustomerAvatarProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** 성별 (Figma `gender`) */
  gender?: CustomerAvatarGender;
  /** 옷차림 (Figma `outfit`). man은 suit만 있음 */
  outfit?: CustomerAvatarOutfit;
  /** 대체 텍스트. 기본은 장식(빈 값): 옆에 고객 이름이 함께 보이는 경우가 대부분이라서 */
  alt?: string;
};

function CustomerAvatar({
  className,
  gender = "woman",
  outfit = "suit",
  alt = "",
  ...props
}: CustomerAvatarProps) {
  // man + casual 일러스트가 없어 man + suit로 대신합니다.
  const resolvedOutfit: CustomerAvatarOutfit =
    gender === "man" ? "suit" : outfit;
  const isWomanCasual = gender === "woman" && resolvedOutfit === "casual";
  const src =
    gender === "man"
      ? customerManSuit
      : isWomanCasual
        ? customerWomanCasual
        : customerWomanSuit;

  return (
    <span
      data-slot="customer-avatar"
      data-gender={gender}
      data-outfit={resolvedOutfit}
      className={cn(styles.customerAvatar, className)}
      {...props}
    >
      <img
        src={src}
        alt={alt}
        className={cn(styles.image, isWomanCasual && styles.imageWomanCasual)}
      />
    </span>
  );
}

export { CustomerAvatar };
export type { CustomerAvatarProps };
