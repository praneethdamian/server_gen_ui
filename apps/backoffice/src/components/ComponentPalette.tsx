import type { ComponentType } from "@sdui/schema";
import { 
  Target, 
  Circle, 
  SquaresFour, 
  TextAa, 
  Image as ImageIcon, 
  Package, 
  ArrowsOutLineHorizontal 
} from "@phosphor-icons/react";
import React from "react";

const COMPONENT_TYPES: { type: ComponentType; label: string; Icon: React.ComponentType<any> }[] = [
  { type: "Hero", label: "Hero", Icon: Target },
  { type: "Button", label: "Button", Icon: Circle },
  { type: "Card", label: "Card", Icon: SquaresFour },
  { type: "Text", label: "Text", Icon: TextAa },
  { type: "Image", label: "Image", Icon: ImageIcon },
  { type: "Container", label: "Container", Icon: Package },
  { type: "Spacer", label: "Spacer", Icon: ArrowsOutLineHorizontal },
];

export function ComponentPalette() {
  const handleDragStart = (e: React.DragEvent, type: ComponentType) => {
    e.dataTransfer.setData("componentType", type);
    e.dataTransfer.effectAllowed = "copy";
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">Components</h2>
      <div className="space-y-2">
        {COMPONENT_TYPES.map(({ type, label, Icon }) => (
          <div
            key={type}
            draggable
            onDragStart={(e) => handleDragStart(e, type)}
            className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200 cursor-move hover:bg-blue-50 hover:border-blue-300 transition-colors"
          >
            <Icon size={24} weight="duotone" className="text-blue-600" />
            <span className="font-medium text-gray-700">{label}</span>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-gray-600">
          <strong>Tip:</strong> Drag components onto the canvas to build your screen layout
        </p>
      </div>
    </div>
  );
}
