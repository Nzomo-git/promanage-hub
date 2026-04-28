export default function Settings() {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">Settings</h1>
  
        <div className="mt-4 space-y-3">
          <button className="px-4 py-2 bg-gray-200 rounded">
            Change Password
          </button>
  
          <button className="px-4 py-2 bg-red-200 rounded">
            Delete Account
          </button>
        </div>
      </div>
    );
  }