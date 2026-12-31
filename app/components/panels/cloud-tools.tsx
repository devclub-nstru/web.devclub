import { useSite } from "@/app/context/site";
import { Bookmark, LayoutGrid, PanelsTopLeft, Layers } from "../ui/doodles";
import { Portrait, Landscape } from "./cloud-icons";
import { Slider } from "./slider";
import { ToolFilter } from "../window/tool-filter";
import { WindowTools, toolLink } from "../window/window-tools";
import type { CloudPhoto } from "@/app/data/cloud";

const formats = ["All photos", "Portrait", "Landscape"] as const;
export type PhotoFormat = (typeof formats)[number];
const icons = {
  "All photos": Layers,
  Portrait,
  Landscape,
};
export function fitsFormat(photo: CloudPhoto, format: PhotoFormat) {
  return (
    format === "All photos" ||
    (format === "Portrait"
      ? photo.height > photo.width
      : photo.width >= photo.height)
  );
}

export function CloudTools({
  query,
  change,
  photos,
  grid,
  layout,
  format,
  filter,
  savedOnly,
  savedCount,
  toggleSaved,
}: {
  query: string;
  change: (query: string) => void;
  photos: readonly CloudPhoto[];
  grid: boolean;
  layout: (grid: boolean) => void;
  format: PhotoFormat;
  filter: (format: PhotoFormat) => void;
  savedOnly: boolean;
  savedCount: number;
  toggleSaved: () => void;
}) {
  const { copy } = useSite();

  return (
    <WindowTools label="Search Drive photos" value={query} change={change}>
      <Slider
        label="Photo layout"
        index={Number(grid)}
        onChange={(index) => layout(index === 1)}
        items={[
          { name: "Photo wall", content: <PanelsTopLeft size={17} /> },
          { name: "Square grid", content: <LayoutGrid size={17} /> },
        ]}
      />
      <ToolFilter<PhotoFormat>
        label="Photo orientation"
        value={format}
        onChange={filter}
        options={formats.map((name) => ({
          name,
          icon: icons[name],
          count: photos.filter((photo) => fitsFormat(photo, name)).length,
        }))}
      />
      <button
        type="button"
        className={
          toolLink +
          " aria-pressed:border-violet-300 aria-pressed:bg-violet-50 dark:aria-pressed:border-violet-400/50 dark:aria-pressed:bg-violet-500/18"
        }
        aria-label="Show saved photos"
        title="Show saved photos"
        aria-pressed={savedOnly}
        onClick={toggleSaved}
      >
        <Bookmark saved={savedOnly} />
        <span className="hidden @min-[55rem]:inline">
          {copy["cloud-tools"]["Saved"]}
        </span>
        {savedCount > 0 && (
          <span className="text-xs tabular-nums">{savedCount}</span>
        )}
      </button>
    </WindowTools>
  );
}
