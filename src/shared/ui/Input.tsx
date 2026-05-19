'use client';

import { InputHTMLAttributes, memo } from "react";

export type InputProps = Readonly<InputHTMLAttributes<HTMLInputElement>> &
	Readonly<{
		/** Variant of the input. */
		variant?: "primary";

		/** Text to display as label for the input. */
		labelText?: string;

		/** Icon to display on the left of the input. */
		leftIcon?: () => React.ReactNode;

		/** Icon to display on the right of the input. */
		rightIcon?: () => React.ReactNode;
	}>;

const iconColorStyles = {
	primary: "neutral-900",
};

function InputComponent({
	type = "text",
	variant = "primary",
	labelText,
	leftIcon,
	rightIcon,
	...props
}: InputProps) {
	return (
		<label className="flex flex-row gap-2 bg-primary-50 color-neutral-900">
			{labelText && (
				<span className="text-label text-neutral-900">{labelText}</span>
			)}
			<div className="flex flex-row gap-2 bg-primary-50 color-neutral-900">
				{leftIcon && <span className="color-inherit">{leftIcon()}</span>}
				<input
					type={type}
					{...props}
				/>
				{rightIcon && <span className="color-inherit">{rightIcon()}</span>}
			</div>
		</label>
	);
}

InputComponent.displayName = "Input";

/** Input component.  */
export const Input = memo(InputComponent);
