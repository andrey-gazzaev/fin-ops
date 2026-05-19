'use client';

import { memo, useMemo, type ButtonHTMLAttributes } from "react";
import { twJoin } from "tailwind-merge";

export type ButtonProps = Readonly<ButtonHTMLAttributes<HTMLButtonElement>> & Readonly<{

	/** Variant of the button. */
	variant?: "primary";

	/** Mode of the button. */
	mode?: "text" | "outline" | "filled";

	/** Icon to display on the button. */
	icon?: (color: string) => React.ReactNode;
}>;

const commonStyles = "text-label w-full flex items-center justify-center rounded spacing-sm py-[8px] gap-[8px]";

const modeStyles = {
  text: { primary: "text-neutral-900 hover:text-primary-700 hover:bg-neutral-200" },
  outline: {
    primary:
      "text-neutral-900 border border-input border-neutral-300 bg-neutral-0 hover:border-primary-600 hover:bg-neutral-200 hover:text-primary-700",
  },
  filled: {
    primary: "bg-primary-700 text-primary-0 hover:bg-primary-800 focus:bg-primary-800 active:bg-primary-600",
  },
};

const iconColorStyles = {
  text: "neutral-900",
  outline: "neutral-900",
  filled: "primary-0",
};

function ButtonComponent({
	children,
	type = "button",
	mode = "filled",
	variant = "primary",
	icon,
	...props
}: ButtonProps) {
	const buttonClasses =  useMemo(() => twJoin(commonStyles, modeStyles[mode][variant]), [mode, variant]);
  
  const iconColor = useMemo(() => iconColorStyles[mode], [mode]);
  
	return (
		<button type={type} className={buttonClasses} {...props}>
			{icon && <span className={'color-inherit'}>{icon(iconColor)}</span>}
			{children}
		</button>
	);
}

ButtonComponent.displayName = "Button";

/** Button component.  */
export const Button = memo(ButtonComponent);
