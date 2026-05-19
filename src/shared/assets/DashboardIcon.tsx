'use client';

import { memo } from "react";

function DashboardIconComponent({
	color = "currentColor",
	width = 20,
	height = 20,
	...props
}: React.SVGProps<SVGSVGElement>) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width={width}
			height={height}
			fill="none"
			{...props}
		>
			<path
				fill={color}
				d="M10 6V0h8v6zM0 10V0h8v10zm10 8V8h8v10zM0 18v-6h8v6zM2 8h4V2H2zm10 8h4v-6h-4zm0-12h4V2h-4zM2 16h4v-2H2z"
			/>
		</svg>
	);
}

DashboardIconComponent.displayName = "DashboardIcon";

/** Dashboard icon component. */
export const DashboardIcon = memo(DashboardIconComponent);
