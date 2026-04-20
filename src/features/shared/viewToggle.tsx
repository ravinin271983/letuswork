type ViewType = "table" | "grid";

interface ViewToggleProps {
  view: ViewType;
  onChange: (view: ViewType) => void;
}

const ViewToggle = ({ view, onChange }: ViewToggleProps) => {
  return (
    <div className="flex gap-2 bg-gray-100 p-1 rounded-lg w-fit">
      <button
        onClick={() => onChange("table")}
        className={`px-3 py-1 rounded-md text-sm ${
          view === "table"
            ? "bg-white shadow font-medium"
            : "text-gray-500"
        }`}
      >
        Table
      </button>

      <button
        onClick={() => onChange("grid")}
        className={`px-3 py-1 rounded-md text-sm ${
          view === "grid"
            ? "bg-white shadow font-medium"
            : "text-gray-500"
        }`}
      >
        Cards
      </button>
    </div>
  );
}
export default ViewToggle;