import { useEditorStore } from "../store/editor-store";
import { saveScreen } from "../lib/api";
import { useState } from "react";

export function Toolbar() {
  const { screenId, screenName, setScreenName, components, clearScreen } = useEditorStore();
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    try {
      setIsSaving(true);
      await saveScreen(screenId, screenName, components);
      alert("Screen saved successfully!");
    } catch (error) {
      console.error("Save error:", error);
      alert("Failed to save screen");
    } finally {
      setIsSaving(false);
    }
  };

  const handleExportJSON = () => {
    const data = {
      metadata: {
        screenId,
        name: screenName,
        version: 1,
      },
      components,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${screenId}.json`;
    a.click();
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-gray-800">ibSuite eWallet Studio</h1>
        <input
          type="text"
          value={screenName}
          onChange={(e) => setScreenName(e.target.value)}
          className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleExportJSON}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
        >
          Export JSON
        </button>
        <button
          onClick={clearScreen}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
        >
          Clear
        </button>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {isSaving ? "Saving..." : "Save"}
        </button>
      </div>
    </div>
  );
}
