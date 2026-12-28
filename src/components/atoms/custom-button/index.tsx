import clsx from "clsx";
import { ArrowUpRight, MoveRight } from "lucide-react";
import type { CustomButtonProps } from "./props";

export const CustomButton = ({
  children,
  variant = "primary",
  isExternal = false,
  className,
  ...props
}: CustomButtonProps) => {
  const isPrimary = variant === "primary";
  const Icon = isPrimary ? MoveRight : ArrowUpRight;

  return (
    <a
      {...props}
      className={clsx(
        "group inline-flex w-max items-center justify-center whitespace-nowrap font-manrope text-[2rem] font-medium",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-blue",
        "max-mobile:min-h-[44px] max-mobile:text-[max(1.8rem,14px)]",
        isPrimary
          ? "h-[7rem] gap-[3.2rem] bg-dark-blue px-[3.4rem] text-cream!"
          : "h-[5.4rem] gap-[2.2rem] border-b-[1.5px] border-bronze text-dark-blue!",
        className,
      )}
      target={isExternal ? "_blank" : props.target}
      rel={isExternal ? "noopener noreferrer" : props.rel}
    >
      {children}
      <Icon
        aria-hidden="true"
        strokeWidth={1.25}
        className={clsx(
          "size-[3rem] motion-safe:transition-transform motion-safe:duration-300",
          isPrimary
            ? "motion-safe:group-hover:translate-x-2"
            : "motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1",
        )}
      />
    </a>
  );
};
