export default function Clients() {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">Clients</h1>
  
        <div className="mt-4 grid gap-4">
          <div className="p-4 bg-gray-100 rounded">
            John Doe - Active
          </div>
          <div className="p-4 bg-gray-100 rounded">
            Jane Smith - Pending
          </div>
        </div>
      </div>
    );
  }