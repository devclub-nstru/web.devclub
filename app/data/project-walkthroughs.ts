import type { Project } from "./projects";

type Step = [art: Project["art"], label: string, description: string];

export const walkthroughs: Record<Project["repo"], [Step, Step, Step]> = {
  component_library: [
    [
      "layers",
      "Preview",
      "Start with Dither in the component studio. Adjust one control at a time and watch how the effect responds before adding it to a page.",
    ],
    [
      "code",
      "Install",
      "The CLI copies the component into the UI directory and installs its dependencies. Check the aliases in components.json if your project keeps its UI in a custom folder.",
    ],
    [
      "monitor",
      "Test",
      "Try the Meet Team carousel using a mouse, then put the mouse aside. Check that keyboard selection reaches the same member and the profile link stays in sync.",
    ],
  ],
  Async_node: [
    [
      "ticket",
      "Receive",
      "Imagine a webhook arriving when a GitHub issue opens. Inspect the incoming issue number and title before they enter the rest of the workflow.",
    ],
    [
      "branch",
      "Route",
      "Use an HTTP request to apply a label. If the action fails, compare the node’s input and response in the execution history before repeating it.",
    ],
    [
      "monitor",
      "Verify",
      "Follow the run in real time, then check its saved logs. A successful label change and a delivered Slack message are separate outcomes to verify.",
    ],
  ],
  Trace: [
    [
      "layers",
      "Organize",
      "A workspace contains projects, and each project contains canvases. Put an endpoint description and a sequence diagram in the same project so they share a review context.",
    ],
    [
      "diagram",
      "Co-edit",
      "Open the same canvas twice. A Yjs room connects the editors. Change one message in the sequence and follow the other editor’s cursor as the diagram updates.",
    ],
    [
      "wave",
      "Recover",
      "Disconnect one editor and make another change. IndexedDB keeps the draft for that account and canvas. On reconnect, compare versions if Trace asks which draft to keep.",
    ],
  ],
  "re-Streamline": [
    [
      "stream",
      "Capture",
      "Start with a browser camera over WebRTC or use OBS over RTMP. MediaMTX accepts both feeds, giving the processing stage a common input.",
    ],
    [
      "layers",
      "Encode",
      "FFmpeg turns a single live source into 720p, 480p and 360p versions. Each quality gives the viewer’s player another option when bandwidth changes.",
    ],
    [
      "monitor",
      "Replay",
      "The HLS origin serves live segments while object storage retains the replay. After stopping the stream, compare the recording with what the viewer saw live.",
    ],
  ],
  rippleX: [
    [
      "state",
      "Create",
      "Create one counter signal with ripple(0). Read it from two components with useRipple so the displays share one value.",
    ],
    [
      "wave",
      "Update",
      "Emit an increment event from the button. In the async example the handler waits one second before updating the count, giving the loading state time to appear.",
    ],
    [
      "monitor",
      "Inspect",
      "Compare the subscribed views with a one-off read through peek(). Both views should follow the updated value. The one-off read does not register a new subscriber.",
    ],
  ],
  "DeskBuddy-Client": [
    [
      "layers",
      "Prepare",
      "Start with a small CSV of test students. Use the send screen to distribute individual QR codes and check that each test address receives its own pass.",
    ],
    [
      "scan",
      "Scan",
      "Select the right check-in stage before opening the camera. A readable QR code identifies the student, while the selected stage determines which checkpoint the volunteer is handling.",
    ],
    [
      "ticket",
      "Review",
      "Return to the dashboard and compare the student record with the checkpoint you selected. Try the next stage with the same pass and review what changes.",
    ],
  ],
  "DCODE-Smaple-Repo": [
    [
      "branch",
      "Fork",
      "Create a copy under your account. Compare the fork with the club repository before editing so unrelated changes stay out of your first contribution.",
    ],
    [
      "code",
      "Edit",
      "Add one Markdown entry under the contributors heading. Preview the rendered name and open its link to check that the handle and destination belong to the same person.",
    ],
    [
      "diagram",
      "Review",
      "Compare your branch with the upstream branch. The diff should show just the new entry. Open a pull request and use the same branch to respond to review comments.",
    ],
  ],
  YASML_experimental: [
    [
      "state",
      "Model",
      "Consider two domains, a cart and a profile. The proposal would give each its own store, while a registry would keep both available to the inspector.",
    ],
    [
      "branch",
      "Dispatch",
      "Imagine adding an item to the cart. The intended design would update the cart badge while leaving a component subscribed only to the profile alone.",
    ],
    [
      "monitor",
      "Trace",
      "A useful prototype check would be to inspect the action, the previous cart and the resulting cart together. The early developer-tools commit is a starting point for this experiment.",
    ],
  ],
  "Open-Source-Tracker-NST": [
    [
      "branch",
      "Collect",
      "Take one student’s GitHub activity. Pull requests and issues are separate inputs, so a new issue and a merged contribution should be distinguishable in the imported records.",
    ],
    [
      "layers",
      "Qualify",
      "Compare an open pull request with a clean merged one. Only the eligible merge belongs in the ranking. Spam filtering adds another check before the dashboard counts it.",
    ],
    [
      "chart",
      "Rank",
      "Check the public dashboard after the cluster job runs. If a merge is missing, check indexing and the most recent import before assuming the ranking rule excluded it.",
    ],
  ],
  "tekron-2.0-APK": [
    [
      "ticket",
      "Arrive",
      "An invited participant signs in before reaching the gate. Their pass and venue map are available while they wait for approval.",
    ],
    [
      "scan",
      "Admit",
      "An administrator scans the pass and reviews the participant. The backend separates participant and administrator controllers, with authentication guards on the routes.",
    ],
    [
      "layers",
      "Explore",
      "After approval, switch to the participant dashboard. Compare the assigned schedule with the latest organizer announcement before heading to the venue.",
    ],
  ],
  "cluster-watch": [
    [
      "monitor",
      "Observe",
      "Find a busy owner bucket and compare it with total CPU demand. A member can inspect their own pods and history while other members’ detailed profiles stay private.",
    ],
    [
      "wave",
      "Record",
      "The dashboard writes one SQLite row per active bucket each minute. Minute samples are retained for eight days, with hourly aggregates available for longer comparisons.",
    ],
    [
      "chart",
      "Compare",
      "Compare the one-hour view with the 30-day view. A short spike can disappear into an hourly average, so use the shorter range when investigating a sudden slowdown.",
    ],
  ],
  "open-source-dojo": [
    [
      "branch",
      "Start",
      "Begin with a contributor file, then write a glossary entry and draw an SVG avatar. These first three pull requests practice the same branch workflow with different file types.",
    ],
    [
      "code",
      "Test",
      "Quest four asks for a test of existing code. Quest five adds a typed Python function, a docstring and a matching test in a separate test directory.",
    ],
    [
      "diagram",
      "Resolve",
      "In the sixth quest, sync with upstream, reproduce the planted bug and submit a fix with its test. Link the issue in the pull request so the merge closes the right task.",
    ],
  ],
};
