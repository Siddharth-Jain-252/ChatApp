import React from "react";

const FormField = ({ label, error, children, hint }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-semibold tracking-wide" style={{ color: "rgb(100, 255, 218)" }}>
      {label}
    </label>
    {children}
    {hint && !error && (
      <p className="text-xs" style={{ color: "rgb(100, 180, 160)" }}>
        {hint}
      </p>
    )}
    {error && (
      <p className="text-xs font-medium flex items-center gap-1" style={{ color: "rgb(255, 100, 100)" }}>
        <span>⚠</span> {error}
      </p>
    )}
  </div>
);

export default FormField;