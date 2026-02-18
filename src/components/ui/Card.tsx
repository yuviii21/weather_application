import React from "react";

// Generic card container for grouping related weather information.

// Card supports optional glass morphic accent border
export const Card: React.FC<React.PropsWithChildren<{ accent?: boolean }>> = ({ children, accent }) => {
  return (
    <div
      className={accent ? "card card-glass-accent" : "card"}
      style={{ position: "relative", overflow: "hidden" }}
    >
      {children ?? "Card placeholder"}
    </div>
  );
};


