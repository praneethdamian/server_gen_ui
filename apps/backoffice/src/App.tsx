import { useState } from "react";
import { EditorCanvas } from "./components/EditorCanvas";
import { ComponentPalette } from "./components/ComponentPalette";
import { PropertiesPanel } from "./components/PropertiesPanel";
import { Toolbar } from "./components/Toolbar";

function App() {
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Left Sidebar - Component Palette */}
      <div className="w-64 bg-white border-r border-gray-200 overflow-y-auto">
        <ComponentPalette />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <Toolbar />

        {/* Canvas */}
        <div className="flex-1 overflow-auto p-8">
          <EditorCanvas
            selectedComponentId={selectedComponentId}
            onSelectComponent={setSelectedComponentId}
          />
        </div>
      </div>

      {/* Right Sidebar - Properties Panel */}
      <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
        <PropertiesPanel selectedComponentId={selectedComponentId} />
      </div>
    </div>
  );
}

export default App;
