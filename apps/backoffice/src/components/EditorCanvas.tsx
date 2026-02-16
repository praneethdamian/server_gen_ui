import { DndContext, DragEndEvent, closestCenter } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import { useEditorStore } from "../store/editor-store";
import { SortableComponent } from "./SortableComponent";
import type { Component, ComponentType } from "@sdui/schema";

interface EditorCanvasProps {
  selectedComponentId: string | null;
  onSelectComponent: (id: string | null) => void;
}

export function EditorCanvas({ selectedComponentId, onSelectComponent }: EditorCanvasProps) {
  const { components, addComponent, reorderComponents } = useEditorStore();

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const componentType = e.dataTransfer.getData("componentType") as ComponentType;

    if (!componentType) return;

    const newComponent = createDefaultComponent(componentType);
    addComponent(newComponent);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = components.findIndex((c) => c.id === active.id);
      const newIndex = components.findIndex((c) => c.id === over.id);
      reorderComponents(arrayMove(components, oldIndex, newIndex));
    }
  };

  const handleCanvasClick = () => {
    onSelectComponent(null);
  };

  return (
    <div className="flex items-center justify-center min-h-full">
      {/* Phone Frame */}
      <div className="relative bg-gray-900 rounded-[3rem] p-3 shadow-2xl" style={{ width: '375px', minHeight: '667px' }}>
        {/* Phone Outer Bezel */}
        <div className="relative bg-white rounded-[2.5rem] overflow-hidden" style={{ height: '100%', minHeight: '640px' }}>
          {/* Dynamic Island (iPhone 14 Pro style) */}
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 bg-black rounded-full z-50 flex items-center justify-center gap-1" 
               style={{ width: '120px', height: '35px' }}>
            <div className="w-10 h-1 bg-gray-900 rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-gray-900 rounded-full"></div>
          </div>
          
          {/* Screen Content */}
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={handleCanvasClick}
            className="h-full bg-white overflow-y-auto"
            style={{ paddingTop: '45px' }}
          >
            {components.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-400 px-4">
                <p className="text-sm text-center">Drag components here to start building</p>
              </div>
            ) : (
              <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={components.map((c) => c.id)} strategy={verticalListSortingStrategy}>
                  <div>
                    {components.map((component) => (
                      <SortableComponent
                        key={component.id}
                        component={component}
                        isSelected={selectedComponentId === component.id}
                        onSelect={() => onSelectComponent(component.id)}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            )}
          </div>
        </div>
        
        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-700 rounded-full"></div>
      </div>
    </div>
  );
}

function createDefaultComponent(type: ComponentType): Component {
  const id = `${type.toLowerCase()}-${Date.now()}`;

  switch (type) {
    case "Hero":
      return {
        id,
        type: "Hero",
        props: {
          title: "Hero Title",
          subtitle: "Hero subtitle text",
          className: "bg-blue-500 text-white p-8",
        },
      };
    case "Button":
      return {
        id,
        type: "Button",
        props: {
          label: "Click Me",
          variant: "primary",
          size: "md",
          className: "bg-blue-500 text-white",
        },
      };
    case "Card":
      return {
        id,
        type: "Card",
        props: {
          title: "Card Title",
          description: "Card description",
          className: "bg-white rounded-lg p-4",
        },
      };
    case "Text":
      return {
        id,
        type: "Text",
        props: {
          content: "Sample text",
          variant: "body",
          className: "text-gray-800",
        },
      };
    case "Image":
      return {
        id,
        type: "Image",
        props: {
          url: "https://via.placeholder.com/400x300",
          alt: "Placeholder",
          className: "w-full rounded",
        },
      };
    case "Container":
      return {
        id,
        type: "Container",
        props: {
          direction: "column",
          gap: 16,
          padding: 16,
          className: "bg-gray-100 rounded",
        },
      };
    case "Spacer":
      return {
        id,
        type: "Spacer",
        props: {
          height: 24,
          className: "",
        },
      };
    default:
      throw new Error(`Unknown component type: ${type}`);
  }
}
