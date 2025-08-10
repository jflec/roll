import React from "react";

export default function SaveStatus({ saveLoading, saveLoaded }) {
  return (
    <div className="save-status">
      {saveLoading ? "Loading save…" : saveLoaded ? "Save loaded ✓" : ""}
    </div>
  );
}
