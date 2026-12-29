type Lesson = {
  setup: string;
  example: string;
  output: string;
  question: string;
  choices: [string, string, string];
  answer: 0 | 1 | 2;
  why: string;
};

export const lessons = {
  github: {
    setup: "A GitHub account and a personal practice repository",
    example:
      "You spot a typo on a club website. Make a branch called fix-event-date, edit the date and commit it. A pull request shows the difference between your branch and the destination branch so a reviewer can check the correction before merging.",
    output:
      "A pull request with one clear change and a short explanation of how you checked it.",
    question: "Where can a reviewer inspect exactly which lines changed?",
    choices: [
      "The repository description",
      "The Files changed tab",
      "The list of branch names",
    ],
    answer: 1,
    why: "Files changed compares the proposed work with the base branch. Use it to catch accidental edits before requesting a review.",
  },
  dcode: {
    setup: "A fork of the DCODE repository and a GitHub profile",
    example:
      "In Markdown, the text inside square brackets is what readers see. The destination goes inside parentheses. For example, [DevClub](https://github.com/devclub-nstru) displays the club name and links to its organization. Test both parts in the preview.",
    output: "One profile entry whose visible handle and destination match.",
    question:
      "Your name looks correct, but the link opens another profile. Which part needs fixing?",
    choices: [
      "The URL in parentheses",
      "The text in square brackets",
      "The contributor heading",
    ],
    answer: 0,
    why: "The label and destination are independent. Always follow the rendered link as part of review.",
  },
  merge: {
    setup: "A local Git repository with an initial commit",
    example:
      "Imagine the main branch points to commit A. A feature adds B and a hotfix independently adds C to main. Neither branch includes the other. A normal merge compares both tips with their shared ancestor A to combine the two changes.",
    output:
      "A commit graph showing the feature and hotfix, with an explanation of where the histories diverged.",
    question: "When can Git fast-forward a branch during a merge?",
    choices: [
      "Both branches changed the same file",
      "The branches have different names",
      "The current tip is an ancestor of the incoming tip",
    ],
    answer: 2,
    why: "A fast-forward moves the branch pointer along an existing history. Diverging work requires a different integration step.",
  },
  dojo: {
    setup: "A GitHub fork, Git and a Python environment for the later quests",
    example:
      "Treat each quest as a separate review. After the contributor file comes a glossary entry, then an SVG avatar. The final three quests move into tests, a new function and a bug fix. Start a fresh branch from a synced base each time.",
    output:
      "A small pull request with the correct base branch and a passing quest check.",
    question:
      "The bot reports unexpected files from an earlier quest. What should you inspect first?",
    choices: [
      "The repository description",
      "The pull request’s base branch and diff",
      "The color of your avatar",
    ],
    answer: 1,
    why: "A branch based on earlier work can include unrelated files. Comparing it with the intended upstream branch reveals what the bot sees.",
  },
  grid: {
    setup: "A browser and an HTML page with six sibling elements",
    example:
      "A 680 px gallery with two 16 px gaps has 648 px left for three columns. Each gets 216 px. Try repeat(auto-fit, minmax(200px, 1fr)) and watch the grid drop to two columns as the available width falls below 632 px.",
    output:
      "A gallery that adapts from one to three columns with consistent gaps and readable titles.",
    question:
      "Three columns need 200 px each and two gaps need 16 px each. What is the minimum content width?",
    choices: ["632 px", "616 px", "648 px"],
    answer: 0,
    why: "Three minimum widths add up to 600 px. There are two gaps between three columns, adding 32 px.",
  },
  react: {
    setup: "JavaScript arrays, JSX and a small list of products",
    example:
      "Suppose the list contains an available apple and a sold-out apricot. Searching for “ap” shows both. Turning on the stock filter leaves the apple. Store the query and checkbox value, then calculate the visible rows from those inputs and the product list.",
    output:
      "A searchable table that returns to the original list when both filters are cleared.",
    question: "Which value can be calculated during rendering?",
    choices: [
      "The text the visitor typed",
      "The checkbox selection",
      "The list of matching products",
    ],
    answer: 2,
    why: "The visible list follows from the products and the two filters. Storing another copy creates an extra value to keep synchronized.",
  },
  types: {
    setup: "Basic TypeScript types and a function that handles a request",
    example:
      "Picture a union with three status values. Loading has no payload, success carries data and error carries a message. Inside a success branch, TypeScript knows it can read data. Keeping the payload on its matching variant rules out impossible combinations.",
    output:
      "A request renderer with an exhaustive switch that flags an unhandled state.",
    question: "What tells TypeScript that the data property exists?",
    choices: [
      "A shared variable name",
      "A status check that isolates the success variant",
      "An optional property on every variant",
    ],
    answer: 1,
    why: "A literal status is a discriminant. Checking it narrows the union to the variants that can have that value.",
  },
  ui: {
    setup: "A React project with Tailwind and access to the component studio",
    example:
      "Take a carousel with an active portrait and a matching profile link. Change the selection by keyboard, mouse and touch. Each input should leave the same person selected. With reduced motion on, the active name and link still need to update together.",
    output:
      "A component with a documented customization and a short keyboard and reduced-motion test record.",
    question: "With reduced motion enabled, what should the carousel do?",
    choices: [
      "Update the selection without a large movement",
      "Ignore the selection",
      "Hide keyboard controls",
    ],
    answer: 0,
    why: "Motion is feedback. The selected profile and its link must remain usable even if movement is suppressed.",
  },
  next: {
    setup: "React fundamentals and the dashboard course starter project",
    example:
      "Imagine you are viewing page six of all invoices. A search narrows the results to just two pages. Keeping page six would show an empty table even though matches exist. Update the query and reset the page together, then read both from the URL.",
    output:
      "A dashboard whose filtered page can be reopened from its URL without losing the search.",
    question:
      "A new search has only one page of matches. What should happen to a previous page-six selection?",
    choices: ["Keep page six", "Discard the search", "Reset to page one"],
    answer: 2,
    why: "Pagination belongs to the current result set. Starting at page one avoids requesting a page outside the new range.",
  },
  http: {
    setup: "A browser with the Network panel open",
    example:
      "Refresh a page with caching enabled. A 200 response can carry the page body. A conditional request may receive 304 and reuse a cached representation. A 404 indicates the requested resource was not found. Compare the request URL and headers before diagnosing the response.",
    output:
      "Three annotated requests explaining what the browser should display for each status.",
    question:
      "What does a 304 response tell a client that made a conditional GET?",
    choices: [
      "The server created a resource",
      "The cached representation can be reused",
      "The URL is missing",
    ],
    answer: 1,
    why: "A 304 tells the client that the representation has not changed since the supplied validator. A new response body is unnecessary.",
  },
  routes: {
    setup: "Node.js and a local Express application",
    example:
      "GET /books can return an array while POST /books adds an entry. The path names the collection, and the method selects the operation. Try requests in this order, GET, POST, GET. The final response should include the new entry if the handler stored it.",
    output:
      "Two routes and a short request log showing a book being added and retrieved.",
    question:
      "What allows two handlers to use the same /books path for different operations?",
    choices: [
      "Different HTTP methods",
      "Different editor tabs",
      "Different response colors",
    ],
    answer: 0,
    why: "Express matches the method as well as the route path. GET and POST can therefore reach distinct handlers.",
  },
  sql: {
    setup: "Basic SELECT statements and two sample tables",
    example:
      "Start with weather rows for Pune and Sonipat, and a cities table containing only Pune. An inner join on the city name returns Pune. A left join from weather retains both rows, with NULL for the missing Sonipat city details.",
    output:
      "Two query results that explain which weather reports lack a matching city.",
    question: "Which query keeps every report even when the city is missing?",
    choices: [
      "An inner join",
      "A left join starting from cities",
      "A left join starting from weather",
    ],
    answer: 2,
    why: "A left join preserves every row from its left input. Choosing the correct starting table determines what survives.",
  },
  async: {
    setup:
      "Basic HTTP requests and a sample issue payload with no personal data",
    example:
      "An issue triggers a workflow. The HTTP node labels the issue successfully, then the notification fails. Check the two node logs separately. Before repeating the workflow, identify which action already ran and whether repeating it could send duplicate messages.",
    output:
      "A workflow diagram showing the input, output and failure check for each node.",
    question:
      "The issue has its label, but no message arrived. Where should you look first?",
    choices: [
      "The canvas color settings",
      "The notification node’s execution log",
      "The workflow name",
    ],
    answer: 1,
    why: "The label is evidence that the earlier step ran. The delivery log is the closest evidence to the missing message.",
  },
  docker: {
    setup: "Docker running locally and the workshop sample application",
    example:
      "Create an item, then replace the container using the same image. Data stored only in that container’s writable layer disappears with the old container. Repeat the exercise with the app’s data directory mounted to the same named volume on both runs.",
    output:
      "A short before-and-after record showing which data survived replacement.",
    question:
      "What should the replacement container reuse to read the saved data?",
    choices: [
      "The same named volume at the data path",
      "The previous terminal window",
      "Only the original image tag",
    ],
    answer: 0,
    why: "A named volume has a lifecycle separate from the container. Reattaching it at the expected path makes the data available again.",
  },
  actions: {
    setup: "A GitHub repository where you can run a practice workflow",
    example:
      "A push starts a workflow, which starts a job on a runner. That job might check out the repository, install packages and run tests. If installation fails, inspect that step before investigating tests that never ran.",
    output:
      "A link to a workflow run with its trigger, job name and output from one step identified.",
    question: "Where is the most precise record of a failing command?",
    choices: [
      "The repository’s topic list",
      "The workflow filename",
      "The failed step’s log",
    ],
    answer: 2,
    why: "The job groups the work. Expanding the individual step reveals its command, output and failure details.",
  },
  kubernetes: {
    setup: "A practice Kubernetes cluster and a working kubectl setup",
    example:
      "Set a deployment’s desired replica count to three. While a new pod starts, only two may be ready. Compare the desired and ready values, then inspect the remaining pod’s events and readiness checks. A service can keep a stable address as pods change.",
    output:
      "A scaling record that distinguishes the requested number of replicas from those ready to serve.",
    question:
      "Three replicas are desired, but two are ready. What should you investigate?",
    choices: [
      "The spelling of the dashboard title",
      "The pending pod’s events and readiness checks",
      "The order of local files",
    ],
    answer: 1,
    why: "Desired replicas express intent. Pod state and readiness explain why actual serving capacity may differ.",
  },
  cluster: {
    setup: "Basic Kubernetes concepts and the Cluster Watch guide",
    example:
      "A workload uses four CPU cores for one minute and stays idle for 59 minutes. Its hourly average is about 0.067 cores. A minute-level view exposes the spike that a long-range chart smooths away. Choose a time range that fits the question.",
    output:
      "Two observations about the same workload, one at short range and one using hourly aggregates.",
    question:
      "Which view is most useful for a one-minute spike that just happened?",
    choices: [
      "Recent minute samples",
      "A monthly average",
      "A count of all owners",
    ],
    answer: 0,
    why: "Averages hide short bursts. Recent minute samples give the best available detail for a brief event.",
  },
} satisfies Record<string, Lesson>;
