import { organization } from "@/app/data/club";
import { useSite } from "@/app/context/site";
import { WindowTools, toolLink } from "../window/window-tools";
import { Glyph } from "../ui/icons";
import { ToolFilter } from "../window/tool-filter";
import {
  Boxes,
  Layers,
  LayoutGrid,
  List,
  School,
  Library,
  Wrench,
  PanelsTopLeft,
  GraduationCap,
  ListFilter,
} from "@/app/components/ui/doodles";
import { Slider } from "./slider";

import { categories, type Project } from "@/app/data/projects";

const sources = [
  { name: "All sources", icon: Layers },
  { name: "DevClub", icon: Boxes },
  { name: "Campus", icon: School },
] as const;
export type Source = (typeof sources)[number]["name"];
export const projectSource = (project: Project) =>
  project.owner === organization ? "DevClub" : "Campus";
const groups = ["All", ...categories] as const;
export type Category = (typeof groups)[number];

const categoryIcons = {
  All: ListFilter,
  Libraries: Library,
  Tools: Wrench,
  Apps: PanelsTopLeft,
  Learning: GraduationCap,
};
type FilterProps = {
  query: string;
  setQuery: (value: string) => void;
  owner: Source;
  setOwner: (value: Source) => void;
  category: Category;
  setCategory: (value: Category) => void;
  compact: boolean;
  setCompact: (value: boolean) => void;
  matches: readonly Project[];
};

export function ProjectFilters({
  query,
  setQuery,
  owner,
  setOwner,
  category,
  setCategory,
  compact,
  setCompact,
  matches,
}: FilterProps) {
  const { organization, copy } = useSite();

  const fromOwner = matches.filter(
    (p) => owner === "All sources" || projectSource(p) === owner,
  );
  const fromCategory = matches.filter(
    (p) => category === "All" || p.category === category,
  );
  return (
    <WindowTools
      label="Search projects"

      value={query}
      change={setQuery}
    >
      <Slider
        label="Project layout"
        items={[
          { name: "Grid view", content: <LayoutGrid className="size-4" /> },
          { name: "List view", content: <List className="size-4" /> },
        ]}
        index={Number(compact)}
        onChange={(i) => setCompact(i === 1)}
      />
      <ToolFilter<Source>
        label="Project source"
        value={owner}
        onChange={setOwner}
        options={sources.map((source) => ({
          ...source,
          count: fromCategory.filter(
            (p) =>
              source.name === "All sources" || projectSource(p) === source.name,
          ).length,
        }))}
      />
      <ToolFilter<Category>
        label="Project category"
        value={category}
        onChange={setCategory}
        options={groups.map((name) => ({
          name,
          icon: categoryIcons[name],
          count: fromOwner.filter((p) => name === "All" || p.category === name)
            .length,
        }))}
      />
      <a
        href={organization + "?tab=repositories"}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        title="DevClub repositories"
        className={toolLink}
      >
        <Glyph name="github" />
        <span className="hidden @min-[54rem]:inline">
          {copy["project-filters"]["GitHub"]}
        </span>
      </a>
    </WindowTools>
  );
}
