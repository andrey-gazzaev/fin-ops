import { Button } from "@/src/shared/ui";
import { DashboardIcon } from "@/src/shared/assets";

export function DashboardPage() {
	return (
		<div className="flex flex-col gap-4 p-4">
			DashboardPage

			<section className="flex flex-col gap-4">
				<h2 className="text-h2">Buttons</h2>
				<div className="flex flex-row gap-4">
					<Button icon={() => <DashboardIcon />}>Click me</Button>

					<Button mode="outline" icon={() => <DashboardIcon />}>
						Click me
					</Button>

					<Button mode="text" icon={() => <DashboardIcon />}>
						Click me
					</Button>
				</div>
			</section>

      <section className="flex flex-col gap-4">
        <h2 className="text-h2">Inputs</h2>
        <div className="flex flex-row gap-4">
        </div>
      </section>
		</div>
	);
}
