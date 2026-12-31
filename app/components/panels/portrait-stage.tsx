import { Component, createRef, type ReactNode } from "react";
import { type Member } from "@/app/data/community";

type StageProps = {
  members: readonly Member[];
  current?: Member;
  pointer: boolean;
  children: ReactNode;
};

export class PortraitStage extends Component<StageProps> {
  private root = createRef<HTMLDivElement>();
  private scroll = 0;
  private flight?: Animation;
  private preference?: MediaQueryList;

  private stop = () => {
    this.flight?.cancel();
    this.flight = undefined;
  };

  componentDidMount() {
    this.preference = matchMedia("(prefers-reduced-motion: reduce)");
    this.preference.addEventListener("change", this.stop);
  }

  componentWillUnmount() {
    this.preference?.removeEventListener("change", this.stop);
    this.stop();
  }

  getSnapshotBeforeUpdate(previous: StageProps) {
    const { current, pointer } = this.props;
    const root = this.root.current;
    if (!root || current === previous.current) return null;
    const viewport = root.closest("[data-window-scroll]");
    if (!viewport) return null;
    if (!previous.current) this.scroll = viewport.scrollTop;
    const member = current ?? previous.current;
    const target =
      member &&
      root.querySelector<HTMLElement>(
        `[data-portrait="${this.props.members.indexOf(member)}"]`,
      );
    const from =
      pointer &&
      !this.preference?.matches &&
      target &&
      (!current || !previous.current)
        ? target.getBoundingClientRect()
        : null;
    return { viewport, target, from };
  }

  componentDidUpdate(
    _previous: StageProps,
    _state: unknown,
    snapshot: ReturnType<PortraitStage["getSnapshotBeforeUpdate"]>,
  ) {
    if (!snapshot) return;
    const { viewport, target, from } = snapshot;
    this.stop();
    viewport.scrollTop = this.props.current ? 0 : this.scroll;
    if (!target?.isConnected || !from?.width) return;
    const to = target.getBoundingClientRect();
    if (!to.width) return;
    const bounds = viewport.getBoundingClientRect();
    if (
      from.bottom <= bounds.top ||
      from.top >= bounds.bottom ||
      to.bottom <= bounds.top ||
      to.top >= bounds.bottom
    )
      return;
    const x = from.left - to.left;
    const y = from.top - to.top;
    const scale = from.width / to.width;
    const easing = getComputedStyle(target)
      .getPropertyValue("--ease-settle")
      .trim();
    this.flight = target.animate(
      [
        { transform: `translate(${x}px,${y}px) scale(${scale})`, zIndex: 20 },
        { transform: "none", zIndex: 20 },
      ],
      {
        duration: 400,
        easing: CSS.supports("animation-timing-function", easing)
          ? easing
          : "ease-out",
      },
    );
  }

  render() {
    return <div ref={this.root}>{this.props.children}</div>;
  }
}
