import type { ReactNode } from "react";

type TechFrameProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article";
};

export function TechFrame({ children, className, as: Tag = "div" }: TechFrameProps) {
  return (
    <Tag className={className ? `tech-frame ${className}` : "tech-frame"}>
      <span className="tech-frame__mark tech-frame__mark--tl" aria-hidden="true" />
      <span className="tech-frame__mark tech-frame__mark--tr" aria-hidden="true" />
      <span className="tech-frame__mark tech-frame__mark--bl" aria-hidden="true" />
      <span className="tech-frame__mark tech-frame__mark--br" aria-hidden="true" />
      {children}
    </Tag>
  );
}
