import * as React from "react";
import { type VariantProps } from "class-variance-authority";
import { Slider as SliderPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";
import styles from "./Slider.module.scss";
import { sliderRootVariants } from "./Slider.variants";


type SliderProps = React.ComponentProps<typeof SliderPrimitive.Root> &
  VariantProps<typeof sliderRootVariants> & {
    /** 손잡이마다 붙일 읽기 이름(`aria-label`). 값 배열과 같은 순서 (예: `["최소 보험료", "최대 보험료"]`) */
    thumbLabels?: string[];
  };

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  SliderProps
>(
  (
    {
      className,
      defaultValue,
      value,
      min = 0,
      max = 100,
      size = "md",
      thumbLabels,
      ...props
    },
    ref,
  ) => {
    const _values = React.useMemo(
      () =>
        Array.isArray(value)
          ? value
          : Array.isArray(defaultValue)
            ? defaultValue
            : [min, max],
      [value, defaultValue, min, max],
    );

    return (
      <SliderPrimitive.Root
        ref={ref}
        data-slot="slider"
        defaultValue={defaultValue}
        value={value}
        min={min}
        max={max}
        className={cn(sliderRootVariants({ size }), className)}
        {...props}
      >
        <SliderPrimitive.Track
          data-slot="slider-track"
          className={styles.sliderTrack}
        >
          <SliderPrimitive.Range
            data-slot="slider-range"
            className={styles.sliderRange}
          />
        </SliderPrimitive.Track>
        {Array.from({ length: _values.length }, (_, index) => (
          <SliderPrimitive.Thumb
            key={index}
            data-slot="slider-thumb"
            aria-label={thumbLabels?.[index]}
            className={styles.sliderThumb}
          />
        ))}
      </SliderPrimitive.Root>
    );
  },
);

Slider.displayName = "Slider";

export { Slider };
export type { SliderProps };
export type { SliderSize } from "./Slider.variants";
