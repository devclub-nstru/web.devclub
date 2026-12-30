import { Select } from "@base-ui/react/select";
import { ChevronDown, type DoodleIcon } from "@/app/components/ui/doodles";
import { Fragment, useState } from "react";

export function ToolFilter<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly { name: T; icon: DoodleIcon; count?: number }[];
  onChange: (value: T) => void;
}) {
  const [keyboard, setKeyboard] = useState(false);
  const Symbol =
    options.find((item) => item.name === value)?.icon ?? options[0].icon;
  return (
    <Select.Root<T>
      value={value}
      modal={false}
      onValueChange={(value) => {
        if (value) onChange(value);
      }}
    >
      <Select.Trigger
        aria-label={label}
        title={label + " · " + value}
        data-filtered={value !== options[0].name}
        onPointerDownCapture={() => setKeyboard(false)}
        onKeyDownCapture={() => setKeyboard(true)}
        className="group flex h-8 shrink-0 items-center gap-1.5 rounded-tool border border-ink/15 bg-(--color-surface) px-2 text-sm font-medium text-ink shadow-sm transition-colors hover:border-ink/35 focus-visible:transition-none data-popup-open:border-violet-500 data-popup-open:ring-2 data-popup-open:ring-violet-100 data-[filtered=true]:border-violet-300 data-[filtered=true]:bg-violet-50 dark:border-black/35 dark:hover:border-black/50 dark:data-popup-open:ring-violet-500/20 dark:data-[filtered=true]:border-violet-400/50 dark:data-[filtered=true]:bg-violet-500/18"
      >
        <Symbol className="size-4.5 shrink-0" />
        <Select.Value className="sr-only">{value}</Select.Value>
        <ChevronDown
          className={
            "ml-auto hidden size-3.5 group-data-popup-open:rotate-180 @min-[25rem]:block " +
            (keyboard
              ? ""
              : "motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-settle")
          }
        />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner
          sideOffset={6}
          align="end"
          alignItemWithTrigger={false}
          className="z-200"
        >
          <Select.Popup
            data-chrome=""
            className={
              "w-42 max-w-(--available-width) origin-(--transform-origin) overflow-hidden rounded-tool border border-ink/15 bg-(--color-surface) p-1 text-ink shadow-menu data-ending-style:opacity-0 data-starting-style:opacity-0 dark:border-black/45 " +
              (keyboard
                ? ""
                : "transition-[opacity,scale] duration-150 ease-out motion-safe:data-ending-style:scale-95 motion-safe:data-starting-style:scale-95")
            }
          >
            <Select.List className="grid max-h-(--available-height) gap-0.5 overflow-y-auto overscroll-contain">
              {options.map(({ name, icon: Icon, count }, index) => (
                <Fragment key={name}>
                  <Select.Item
                    value={name}
                    className="group/item flex min-h-8 cursor-pointer items-center gap-2 rounded-md px-2.5 text-sm font-medium text-ink transition-colors duration-150 ease-out outline-none select-none data-highlighted:bg-violet-50 data-selected:bg-violet-100/80 data-selected:text-violet-950 dark:data-highlighted:bg-violet-500/18 dark:data-selected:bg-violet-500/25 dark:data-selected:text-violet-100"
                  >
                    <Icon className="size-4.5 shrink-0" />
                    <Select.ItemText className="min-w-0 truncate">
                      {name}
                    </Select.ItemText>
                    {count !== undefined && (
                      <span
                        aria-hidden="true"
                        className="ml-auto shrink-0 text-xs text-ink/60 tabular-nums group-data-selected/item:text-violet-900/75 dark:group-data-selected/item:text-violet-200/80"
                      >
                        {count}
                      </span>
                    )}
                  </Select.Item>
                  {index === 0 && options.length > 1 && (
                    <Select.Separator className="my-0.5 h-px bg-ink/10" />
                  )}
                </Fragment>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
