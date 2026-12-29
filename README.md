# DevClub NST × RU

Run `npm ci` and `npm run dev` to preview the landing page. Desktop shortcuts and the mobile menu open the same windows. Press Cmd/Ctrl + K to search shortcuts by name.

Drag across empty desktop space to select shortcuts, then drag the group or use the arrow keys on a selected shortcut. Shift-click or press Space to toggle individual shortcuts. Click the wallpaper to clear the selection or press Escape to cancel a selection in progress. Press Enter to open a focused shortcut. Drop one shortcut or a selected group onto Trash to remove it. A full Trash shows papers and a count. Dropping on other shortcuts swaps positions. Drag a window by its title bar, double-click the title bar to maximize or restore, or press Escape to close the front window. Resize a window by dragging any edge or corner. The controls on the right minimize, maximize or restore, and close each window. The desktop stays light regardless of the system appearance. Minimized windows keep their contents in the dock until closed or refreshed.

Right-click the wallpaper for desktop options. Refresh reloads the page. Sort icons arranges shortcuts alphabetically in either direction. Reset positions restores the original two columns. This browser saves names, positions and Trash contents locally. A smaller viewport temporarily fits the layout without replacing the saved positions.

Right-click a shortcut or focus it and press Shift + F10 to open, rename or move it to Trash. Edit the selected name beneath the icon. Press Enter or click away to save a valid name, or press Escape to cancel. Names must be unique, including those in Trash, and can contain up to 40 characters. Open Trash to restore one shortcut or all of them. If a previous position is occupied, the restored shortcut uses a free slot. Trash itself stays available. Removing a shortcut leaves the underlying page intact.

Hover over a desktop navigation button or focus it and press Arrow Down to browse related pages and links. Click the button to open its main window. Press Escape to close a menu.

Resources organizes the library into four learning paths. The next guide follows the active topic and search query and prioritizes the most recently checked unfinished guide. Overall and topic progress count checked practice steps across the whole library. Edit examples by guide ID in `app/data/resource-lessons.ts`. Search by subject, publisher or task and filter by category. Use the title arrows to revisit guides. Checked steps stay in this browser. Keep resource IDs and the order of existing steps stable when editing `app/data/resources.ts`.

In Projects, Events and Resources, click the magnifier or press Cmd/Ctrl + F to expand search. Escape clears the query first, then collapses an empty field. Clicking elsewhere also collapses an empty search. Narrow windows move the toolbar below the title.

Events uses the campus date in India. Filter by schedule or format, search by topic or venue, then select a calendar day to narrow the list. Select it again to clear the date. Browsing months changes the calendar view. Opening an event shows its details and brings its month into view. Add confirmed announcements to `app/data/events.ts` with ISO dates and an optional inclusive end date. The schedule is curated manually.

Projects shows a curated snapshot of public repositories, grouped by DevClub and campus source. Search by project or technology, combine a source with a category, or switch between grid and list views. Category counts reflect the search and selected source. Source counts reflect the search and selected category. The header menus show a check beside each active filter. Open a menu with Enter, move with the arrow keys, Home or End, and press Enter to select. Escape dismisses the menu. Select a project for feature highlights, its README, issue tracker, pull requests, commit history, clone command and related projects. Hover over the Projects window title to move back and forward through the catalog and visited case studies. The arrows also appear with keyboard focus and stay visible on touch screens when navigation is available. About keeps a separate history of project tabs and Events keeps calendar history until you change the filters. Update the catalog in `app/data/projects.ts` and the shared About demo entries in `app/data/club.ts`.

Each project has a 12-section case study. Use the progress rail or the section menu to jump between chapters. Choose an illustration under Proposed Solution to explore a three-step workflow, or use the arrow keys while a step is focused. Edit the steps in `app/data/project-walkthroughs.ts`. The Final Product section includes local demos where available. Update the repository-specific evidence, metrics and selected contributor handles in `app/data/case-studies.ts` alongside the catalog. Use documented scope when production outcomes are unavailable.

Isometric illustrations pause when out of view, minimized or in a hidden tab. They start paused with reduced motion. Interactive demos have their own controls.

In About, click a project tab or use the arrow keys to switch projects. Each example runs locally and keeps its state while you switch tabs or minimize the window. Use the play and pause buttons to control the checklist or issue workflow. Both pause out of view and start paused with reduced motion. Use the switch between the two showcase lists to explore more tools and projects.

Use the About shortcuts to jump to projects, contributions, campus life or questions. The active demo, clone command and contribution planner share one project selection. Choose a contribution type to draft an introduction. Copying text never posts to Discord.

Select a sprint step to follow an illustrative check-in bug from issue to release. The contribution cards link to the community guide, Discord and GitHub. Expand multiple questions in Good to know to compare answers.

Update the curated [DevClub GitHub](https://github.com/devclub-nstru) project details and contact links in `app/data/club.ts`. About and Projects share these entries. Other desktop links live in `app/data/content.ts`. Membership and event inquiries open the visitor’s mail app. The page does not store submissions.

Run `npm run lint`, `npm run format:check`, `npm run typecheck`, then `npm run build` and `npm test`. Playwright launches the production build on port 3170 and uses locally installed Google Chrome.
