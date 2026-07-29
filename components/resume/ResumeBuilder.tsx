import React from 'react';

export default function ResumeBuilder() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <form className="md:col-span-2 p-4 border rounded bg-white">
        <h3 className="text-lg font-medium mb-4">Profile</h3>
        <div className="grid grid-cols-1 gap-3">
          <label className="text-sm">Full name</label>
          <input className="border p-2 rounded" placeholder="Jane Doe" />
          <label className="text-sm">Headline</label>
          <input className="border p-2 rounded" placeholder="Senior Software Engineer" />
        </div>
      </form>

      <aside className="p-4 border rounded bg-white">
        <h3 className="text-lg font-medium">Preview</h3>
        <div className="mt-3 text-sm text-gray-600">Live preview will render here.</div>
        <div className="mt-4">
          <button className="px-3 py-2 bg-primary text-white rounded">Download PDF</button>
        </div>
      </aside>
    </div>
  );
}
