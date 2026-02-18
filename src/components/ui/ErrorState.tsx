import React from "react";


export const ErrorState: React.FC<{ message?: string }> = ({ message }) => {
  return (
    <div className="error-state" style={{ position: "relative", overflow: "hidden" }}>
      <span style={{ fontWeight: 600, marginRight: 8 }}>⚠️</span>
      {message ?? "Something went wrong."}
    </div>
  );
};
