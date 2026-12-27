# DevClub NST × RU

Run `npm ci` and `npm run dev` to preview the landing page. Desktop shortcuts and the mobile menu open the same windows. Press Cmd/Ctrl + K to search shortcuts by name.

Drag desktop shortcuts or move them with the arrow keys. Dropping on another shortcut swaps their positions. Drag a window by its title bar, double-click the title bar to maximize or restore, or press Escape to close the front window. Resize a window by dragging any edge or corner. The controls on the right minimize, maximize or restore, and close each window. The desktop stays light regardless of the system appearance. Minimized windows keep their contents in the dock until closed or refreshed.

Edit the links and club information in `app/content.ts`. Membership and event inquiries open the visitor’s mail app. The page does not store submissions.

Run `npm run lint`, `npm run format:check`, `npm run typecheck`, then `npm run build` and `npm test`. Playwright launches the production build on port 3170 and uses locally installed Google Chrome.
