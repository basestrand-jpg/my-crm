export default function Navbar() {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-4xl font-black">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Manage your CRM platform.
        </p>
      </div>

      <button className="px-5 py-3 rounded-2xl bg-blue-600 text-white font-bold">
        + Add Customer
      </button>
    </div>
  );
}
