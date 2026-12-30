# DevClub NST × RU

Run `npm ci` and `npm run dev` to preview the landing page. Desktop shortcuts and the mobile menu open the same windows. Press Cmd/Ctrl + K to search shortcuts by name.

The hand-drawn interface icons live in `app/components/ui/doodles`. Use the shared palette in `draw.tsx` for the 24-unit artwork. Window and toolbar actions are in `actions.tsx`, and technology and social icons are in `brands.tsx`. Shortcuts reuse the same art in `app/components/ui/icons.tsx`, where the newsletter count and Trash contents respond to app state.

Drag across empty desktop space to select shortcuts, then drag the group or use the arrow keys on a selected shortcut. Shift-click or press Space to toggle individual shortcuts. Click the wallpaper to clear the selection or press Escape to cancel a selection in progress. Press Enter to open a focused shortcut. Drop one shortcut or a selected group onto Trash to remove it. A full Trash shows papers and a count. Dropping on other shortcuts swaps positions. Drag a window by its title bar, double-click the title bar to maximize or restore, or press Escape to close the front window. Resize a window by dragging any edge or corner. The controls on the right minimize, maximize or restore, and close each window. Minimized windows keep their contents in the dock until closed or refreshed.

Right-click the wallpaper and choose **Settings**, open Settings from the mobile menu, search with Cmd/Ctrl + K or visit `/#panel/settings`. Search within Settings by category or control name. Changes apply immediately and sync between tabs on this site in the same browser profile. Blocked or full browser storage can limit changes to the current tab until reload.

- **Appearance** defaults to Light. Dark and Auto change the desktop menus, window bars, dock and Settings. Auto follows your device. Choose a color theme and adjust transparency.
- **Wallpaper** offers four scenes, direct HTTPS image links and local JPEG, PNG or WebP photos up to 12 MB. The browser saves a resized JPEG locally, up to 2048 pixels on its longest side. A link is saved as a URL and contacts its host when displayed. Use a public image link without private tokens. Picking another wallpaper replaces the saved image. Adjust fit, brightness and blur independently.
- **Desktop & Dock** controls shortcut visibility, size, label backgrounds, dock alignment, magnification and the title bar double-click action.
- **Menu Bar** controls the desktop clock, seconds, date and 24-hour format.

Reset settings restores all four sections after confirmation. It leaves shortcut names, positions, Trash and app data alone.

Right-click the wallpaper for desktop options. Refresh reloads the page. Sort icons arranges shortcuts alphabetically in either direction. Reset positions restores the original two columns. This browser saves names, positions and Trash contents locally. A smaller viewport temporarily fits the layout without replacing the saved positions.

Right-click a shortcut or focus it and press Shift + F10 to open, rename or move it to Trash. Edit the selected name beneath the icon. Press Enter or click away to save a valid name, or press Escape to cancel. Names must be unique, including those in Trash, and can contain up to 40 characters. Open Trash to restore removed shortcuts under `Recently deleted` alongside non-accessible `Archive (cannot be recovered)` artifacts (`app/data/trash.ts`), or search across both sections. If a previous position is occupied, the restored shortcut uses a free slot. Trash itself stays available. Removing a shortcut leaves the underlying page intact.

Hover over a desktop navigation button or focus it and press Arrow Down to browse related pages and links. Click the button to open its main window. Press Escape to close a menu.

Resources organizes the library into four learning paths. The next guide follows the active topic and search query and prioritizes the most recently checked unfinished guide. Overall and topic progress count checked practice steps across the whole library. Edit examples by guide ID in `app/data/resource-lessons.ts`. Search by subject, publisher or task and filter by category. Use the title arrows to revisit guides. Checked steps stay in this browser. Keep resource IDs and the order of existing steps stable when editing `app/data/resources.ts`.

Community opens a searchable team directory. On fine pointers, the visible portraits follow the cursor and react on hover. Reduced motion disables tracking and blinking. Join DevClub opens a separate contact window. Select a portrait to expand it into the member’s profile. Back and Everyone restore the directory scroll position. Keyboard and reduced-motion navigation skip the transition. Select a project title to reveal its demo goal and stack. The roster in `app/data/community.ts` follows the November 2026 portfolio. Nicknames and illustrated avatars are provisional. Project links use a repository slug under the member’s GitHub account and an optional live URL. Missing demos use an email request and missing personal addresses fall back to the club.

In Projects, Events, Resources, Community, Cloud, Newsletter and FAQ, click the magnifier or press Cmd/Ctrl + F to expand search. Escape clears the query first, then collapses an empty field. Clicking elsewhere also collapses an empty search. Narrow windows move the toolbar below the title.

FAQ opens the Help Desk. Collapse the sidebar to an icon rail or use the compact toolbar menu in narrow windows. Choose a topic, ask Pixel for tips or try Find my answer. Search across topics, press Enter to open the first match and use the arrow keys to move between questions. Copy an answer link to open it directly (for example, `/#faq/first`). Keep question IDs stable in `app/data/faq.ts` and update the guided routes and glossary in `app/lib/help.ts` when changing an ID.

Pixel appears on Overview, search and the other non-topic views. Topic illustrations animate automatically and respect reduced motion. FAQ stores bookmarks, feedback and the last topic locally. It does not record opened answers or searches. Ask the team opens an email draft.

Newsletter (DevClub Dispatch) fetches issues from `https://devclubnstru.substack.com/feed` on the server via `app/lib/newsletter.ts` with Next.js `'use cache'` (`revalidate: 900`, falling back cleanly to `app/data/newsletter.ts` offline). The reader shows the cover beside the headline in wide windows and below it on smaller screens. Use Issues on narrow screens or the left rail on desktop to switch between filtered issues. Filter by topic, publication month or bookmarks, browse via the hoverable sidebar rail or mobile menu, bookmark favorites, track read/unread state and reading history locally in this browser, or continue full issues on Substack.

Cloud displays the shared club Drive photos from `app/data/cloud.ts`. Switch between the photo wall and square grid, filter by orientation, search filenames, or bookmark photos on this browser. Open a photo to swipe or use the arrow keys. Click the image or use `+` and `-` to zoom, drag to pan while zoomed, press `R` to rotate, and press `Escape` to return to the current photo.

Events uses the campus date in India. Filter by schedule or format, search by topic or venue, then select a calendar day to narrow the list. Select it again to clear the date. Browsing months changes the calendar view. Opening an event shows its details and brings its month into view. Add confirmed announcements to `app/data/events.ts` with ISO dates and an optional inclusive end date. The schedule is curated manually.

Projects shows a curated snapshot of public repositories, grouped by DevClub and campus source. Search by project or technology, combine a source with a category, or switch between grid and list views. Category counts reflect the search and selected source. Source counts reflect the search and selected category. The header menus show a check beside each active filter. Open a menu with Enter, move with the arrow keys, Home or End, and press Enter to select. Escape dismisses the menu. Select a project for feature highlights, its README, issue tracker, pull requests, commit history, clone command and related projects. Hover over the Projects window title to move back and forward through the catalog and visited case studies. The arrows also appear with keyboard focus and stay visible on touch screens when navigation is available. About keeps a separate history of project tabs and Events keeps calendar history until you change the filters. Update the catalog in `app/data/projects.ts` and the shared About demo entries in `app/data/club.ts`.

Each project has a 12-section case study. Use the progress rail or the section menu to jump between chapters. Choose an illustration under Proposed Solution to explore a three-step workflow, or use the arrow keys while a step is focused. Edit the steps in `app/data/project-walkthroughs.ts`. The Final Product section includes local demos where available. Update the repository-specific evidence, metrics and selected contributor handles in `app/data/case-studies.ts` alongside the catalog. Use documented scope when production outcomes are unavailable.

Isometric illustrations pause when out of view, minimized or in a hidden tab. They start paused with reduced motion. Interactive demos have their own controls.

Join DevClub (also available at `/#panel/join-devclub`) helps visitors draft a membership enquiry. Add an introduction, then preview or open the message in a mail app. The fox stamp follows the pointer and pauses its animations when offscreen or when reduced motion is enabled. The draft stays in memory while minimized and clears when closed. The site does not submit an application.

About features photos from the Cloud archive and highlights from the Events calendar. Use the snapshot arrows or focus either button and press Left or Right. The header shortcuts jump to projects, contributions, campus life and questions.

Click a project tab or use the arrow keys to switch examples. Each demo runs locally and keeps its state when you switch tabs or minimize the window. The clone command follows the selected project. Switch between the toolkit and infrastructure lists to open documentation for each tool.

Select a sprint step to follow an illustrative check-in bug from issue to release. The contribution steps link to the community guide, Discord and GitHub. Expand multiple questions in Good to know to compare answers.

Update the curated [DevClub GitHub](https://github.com/devclub-nstru) project details and contact links in `app/data/club.ts`. About and Projects share these entries. Other desktop links live in `app/data/content.ts`. Membership and event inquiries open the visitor’s mail app. The page does not store submissions.

Terminal opens an interactive browser CLI backed by `GET /api/v1/catalog` (`projects`, non-PII `members`, `events`, `resources`, `newsletter`, and `faq`). Run `help`, `ls`, `open <panel>`, `trash list`, `trash restore <name|--all>`, `doctor`, or collection queries (`<collection> list [--query <term>] [--category <name>] [--json]` and `<collection> show <id> [--json]`). Deep links also support `/#panel/<slug>`. For terminal workflows in a local shell (`bash` 3.2+, `curl`, `jq`), see [`cli/README.md`](cli/README.md).

Run `npm run lint`, `npm run format:check`, `npm run typecheck`, then `npm run build` and `npm test`. Playwright launches the production build on port 3170 and uses locally installed Google Chrome.
