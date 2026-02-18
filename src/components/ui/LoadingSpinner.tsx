import React from "react";


export const LoadingSpinner: React.FC = () => {
  return (
    <div className="loading-spinner" style={{ position: "relative", overflow: "hidden" }}>
      <span style={{ fontWeight: 600, marginRight: 8 }}>⏳</span>
      Loading weather data...
    </div>
  );
};
