# DevClub NST × RU

Run `npm ci` and `npm run dev` to preview the landing page. Desktop shortcuts and the mobile menu open the same windows. Press Cmd/Ctrl + K to search shortcuts by name.

Drag across empty desktop space to select shortcuts, then drag the group or use the arrow keys on a selected shortcut. Shift-click or press Space to toggle individual shortcuts. Click the wallpaper to clear the selection or press Escape to cancel a selection in progress. Press Enter to open a focused shortcut. Drop one shortcut or a selected group onto Trash to remove it. A full Trash shows papers and a count. Dropping on other shortcuts swaps positions. Drag a window by its title bar, double-click the title bar to maximize or restore, or press Escape to close the front window. Resize a window by dragging any edge or corner. The controls on the right minimize, maximize or restore, and close each window. The desktop stays light regardless of the system appearance. Minimized windows keep their contents in the dock until closed or refreshed.

Right-click the wallpaper for desktop options. Refresh reloads the page. Sort icons arranges shortcuts alphabetically in either direction. Reset positions restores the original two columns. This browser saves names, positions and Trash contents locally. A smaller viewport temporarily fits the layout without replacing the saved positions.

Right-click a shortcut or focus it and press Shift + F10 to open, rename or move it to Trash. Edit the selected name beneath the icon. Press Enter or click away to save a valid name, or press Escape to cancel. Names must be unique, including those in Trash, and can contain up to 40 characters. Open Trash to restore one shortcut or all of them. If a previous position is occupied, the restored shortcut uses a free slot. Trash itself stays available. Removing a shortcut leaves the underlying page intact.

Hover over a desktop navigation button or focus it and press Arrow Down to browse related pages and links. Click the button to open its main window. Press Escape to close a menu.

In About, click a project tab or use the arrow keys to switch projects. Each example runs locally and keeps its state while you switch tabs or minimize the window. The checklist pauses when out of view and starts paused when reduced motion is enabled.

Update the curated [DevClub GitHub](https://github.com/devclub-nstru) project details and contact links in `app/data/club.ts`. About and Projects share these entries. Other desktop links live in `app/data/content.ts`. Membership and event inquiries open the visitor’s mail app. The page does not store submissions.

Run `npm run lint`, `npm run format:check`, `npm run typecheck`, then `npm run build` and `npm test`. Playwright launches the production build on port 3170 and uses locally installed Google Chrome.
