import { useEditorStore } from "../store/editor-store";

interface PropertiesPanelProps {
  selectedComponentId: string | null;
}

export function PropertiesPanel({ selectedComponentId }: PropertiesPanelProps) {
  const { components, updateComponent } = useEditorStore();
  const selectedComponent = components.find((c) => c.id === selectedComponentId);

  if (!selectedComponent) {
    return (
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">Properties</h2>
        <p className="text-gray-500 text-sm">Select a component to edit its properties</p>
      </div>
    );
  }

  const handlePropChange = (propName: string, value: any) => {
    updateComponent(selectedComponent.id, {
      props: {
        ...selectedComponent.props,
        [propName]: value,
      },
    } as any);
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">Properties</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Component Type</label>
          <input
            type="text"
            value={selectedComponent.type}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Class Name (Tailwind)</label>
          <input
            type="text"
            value={selectedComponent.props.className || ""}
            onChange={(e) => handlePropChange("className", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., bg-blue-500 p-4 rounded"
          />
        </div>

        {renderComponentSpecificFields(selectedComponent, handlePropChange)}
      </div>
    </div>
  );
}

function renderComponentSpecificFields(component: any, onChange: (prop: string, value: any) => void) {
  const props = component.props;

  switch (component.type) {
    case "Hero":
      return (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              value={props.title}
              onChange={(e) => onChange("title", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
            <input
              type="text"
              value={props.subtitle || ""}
              onChange={(e) => onChange("subtitle", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
            <input
              type="text"
              value={props.imageUrl || ""}
              onChange={(e) => onChange("imageUrl", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
        </>
      );

    case "Button":
      return (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Label</label>
            <input
              type="text"
              value={props.label}
              onChange={(e) => onChange("label", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Variant</label>
            <select
              value={props.variant}
              onChange={(e) => onChange("variant", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="primary">Primary</option>
              <option value="secondary">Secondary</option>
              <option value="outline">Outline</option>
              <option value="ghost">Ghost</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Size</label>
            <select
              value={props.size}
              onChange={(e) => onChange("size", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="sm">Small</option>
              <option value="md">Medium</option>
              <option value="lg">Large</option>
            </select>
          </div>
        </>
      );

    case "Card":
      return (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              value={props.title}
              onChange={(e) => onChange("title", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={props.description || ""}
              onChange={(e) => onChange("description", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              rows={3}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
            <input
              type="text"
              value={props.imageUrl || ""}
              onChange={(e) => onChange("imageUrl", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
        </>
      );

    case "Text":
      return (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
            <textarea
              value={props.content}
              onChange={(e) => onChange("content", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              rows={4}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Variant</label>
            <select
              value={props.variant}
              onChange={(e) => onChange("variant", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="h1">Heading 1</option>
              <option value="h2">Heading 2</option>
              <option value="h3">Heading 3</option>
              <option value="body">Body</option>
              <option value="caption">Caption</option>
            </select>
          </div>
        </>
      );

    case "Image":
      return (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL</label>
            <input
              type="text"
              value={props.url}
              onChange={(e) => onChange("url", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Alt Text</label>
            <input
              type="text"
              value={props.alt || ""}
              onChange={(e) => onChange("alt", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
        </>
      );

    case "Container":
      return (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Direction</label>
            <select
              value={props.direction}
              onChange={(e) => onChange("direction", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="row">Row</option>
              <option value="column">Column</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gap</label>
            <input
              type="number"
              value={props.gap || 0}
              onChange={(e) => onChange("gap", parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Padding</label>
            <input
              type="number"
              value={props.padding || 0}
              onChange={(e) => onChange("padding", parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
        </>
      );

    case "Spacer":
      return (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Height</label>
            <input
              type="number"
              value={props.height || 0}
              onChange={(e) => onChange("height", parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Width</label>
            <input
              type="number"
              value={props.width || 0}
              onChange={(e) => onChange("width", parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
        </>
      );

    default:
      return null;
  }
}
