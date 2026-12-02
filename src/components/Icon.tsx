import type { IndustryId, ServiceGroupId } from "../content/types";

const paths: Record<ServiceGroupId | IndustryId | "arrow" | "chevron" | "check" | "mail" | "clock" | "sun" | "moon", string> = {
  platforms: "M8 8 3 12l5 4M16 8l5 4-5 4M14 4l-4 16",
  integrations: "M8 12h8M6 7a3 3 0 1 0 0 .01M18 17a3 3 0 1 0 0 .01M6 7v4a1 1 0 0 0 1 1M18 17v-4a1 1 0 0 0-1-1",
  modernization: "M4.5 12a7.5 7.5 0 0 1 13.2-4.9M19.5 12a7.5 7.5 0 0 1-13.2 4.9M18 3.5v4h-4M6 20.5v-4h4",
  advisory: "M12 3 4 7v5c0 4.4 3.4 8.4 8 9 4.6-.6 8-4.6 8-9V7l-8-4ZM9 12l2 2 4-4",
  insurance: "M3 12a9 9 0 0 1 18 0ZM12 3V2M12 12v6.5a2.5 2.5 0 0 1-5 0",
  distribution: "M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9ZM3 7.5 12 12l9-4.5M12 12v9",
  realestate: "M3 21h18M5 21V9l7-5 7 5v12M9.5 21v-5h5v5M9 11.5h1.5M13.5 11.5H15",
  arrow: "M5 12h14M13 6l6 6-6 6",
  chevron: "M6 9.5l6 6 6-6",
  check: "M5 12.5 10 17 19 7",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  clock: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",
  sun: "M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z",
  moon: "M20 14.6A8.5 8.5 0 0 1 9.4 4 8.5 8.5 0 1 0 20 14.6Z",
};

export type IconName = keyof typeof paths;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={className ?? "icon"} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={paths[name]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
