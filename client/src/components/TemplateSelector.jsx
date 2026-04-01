const templates = [
  { id: 'classic', label: 'Classic' },
  { id: 'modern', label: 'Modern' },
];

function TemplateSelector({ value, onChange }) {
  return (
    <div className="flex items-center gap-3 flex-1">
      <label className="text-sm font-medium text-gray-700">Template:</label>
      <div className="flex gap-2">
        {templates.map((tmpl) => (
          <button
            key={tmpl.id}
            type="button"
            onClick={() => onChange(tmpl.id)}
            className={`px-4 py-2 text-sm rounded-md border transition-colors ${
              value === tmpl.id
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            {tmpl.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TemplateSelector;
