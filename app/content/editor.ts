export type Field = {
  key: string;
  label: string;
  value: string;
  kind:
    "text" | "url" | "image" | "email" | "date" | "color" | "choice" | "number";
  options?: string[];
  thumbnail?: string;
};
export type Entry = {
  id: string;
  section: string;
  title: string;
  fields: Field[];
};
export type Changes = Record<string, string>;
export type Snapshot = {
  version: number;
  entries: Entry[];
  changes: Changes;
  history: { version: number; published: string }[];
};
