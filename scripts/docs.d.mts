export const docGroups: [string, string[][]][];
export const docPages: { id: string; file: string; title: string; group: string }[];
export function renderDocs(options?: {
  page?: string;
  siteUrl?: string;
  demoUrl?: string;
  local?: boolean;
}): Promise<string>;
