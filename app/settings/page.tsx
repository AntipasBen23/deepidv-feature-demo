import { Panel, SectionHeading } from "@/components/ui";

const placeholders = [
  "Reviewer assignment rules",
  "Risk threshold overrides",
  "Country-specific compliance policies",
  "Audit retention controls"
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Settings"
        title="Placeholder configuration surface"
        description="The MVP is frontend-only, but this page reserves space for future policy and workflow controls."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {placeholders.map((item) => (
          <Panel key={item}>
            <p className="text-lg font-semibold text-ink">{item}</p>
            <p className="mt-2 text-sm text-slate-600">
              Reserved for future backend-integrated configuration capabilities.
            </p>
          </Panel>
        ))}
      </div>
    </div>
  );
}
