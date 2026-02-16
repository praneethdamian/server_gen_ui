import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Component } from "@sdui/schema";
import { useEditorStore } from "../store/editor-store";
import { DotsSixVertical, X } from "@phosphor-icons/react";

interface SortableComponentProps {
  component: Component;
  isSelected: boolean;
  onSelect: () => void;
}

export function SortableComponent({ component, isSelected, onSelect }: SortableComponentProps) {
  const { removeComponent } = useEditorStore();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: component.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const showControls = isSelected;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect();
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="relative group"
      onClick={handleClick}
    >
      {/* Control Bar - Shows above component when hovered or selected */}
      {showControls && (
        <div className="absolute top-0 left-0 right-0 bg-blue-500 text-white px-2 py-1 flex items-center justify-between z-10 shadow-md">
          <div className="flex items-center gap-2">
            {/* Drag Handle */}
            <div
              {...attributes}
              {...listeners}
              className="cursor-grab active:cursor-grabbing flex items-center"
            >
              <DotsSixVertical size={20} weight="bold" />
            </div>
            <span className="font-medium text-xs uppercase tracking-wide">{component.type}</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              removeComponent(component.id);
            }}
            className="hover:bg-red-600 p-1 rounded transition-colors"
          >
            <X size={16} weight="bold" />
          </button>
        </div>
      )}

      {/* Component Preview - No padding, no borders */}
      <div className={showControls ? 'mt-8' : ''}>
        <ComponentPreview component={component} />
      </div>
    </div>
  );
}

function ComponentPreview({ component }: { component: Component }) {
  switch (component.type) {
    case "Hero":
      return (
        <div className="p-4 bg-blue-50">
          <h2 className="text-xl font-bold">{component.props.title}</h2>
          {component.props.subtitle && <p className="text-gray-600">{component.props.subtitle}</p>}
        </div>
      );
    case "Button":
      return (
        <div className="flex justify-center py-2">
          <button className="px-4 py-2 bg-blue-500 text-white rounded">
            {component.props.label}
          </button>
        </div>
      );
    case "Card":
      return (
        <div className="p-4 bg-white shadow-sm">
          <h3 className="font-bold">{component.props.title}</h3>
          {component.props.description && <p className="text-sm text-gray-600">{component.props.description}</p>}
        </div>
      );
    case "Text":
      return <p className="text-gray-800 px-4 py-2">{component.props.content}</p>;
    case "Image":
      return (
        <img
          src={component.props.url}
          alt={component.props.alt || ""}
          className="w-full h-auto block"
        />
      );
    case "Container":
      return (
        <div className="border border-dashed border-gray-300 p-4">
          <span className="text-xs text-gray-500">Container ({component.props.direction})</span>
        </div>
      );
    case "Spacer":
      return (
        <div className="border border-dashed border-gray-300 flex items-center justify-center"
          style={{ height: component.props.height || 24 }}>
          <span className="text-xs text-gray-500">Spacer</span>
        </div>
      );
    default:
      return <div>Unknown component</div>;
  }
}
