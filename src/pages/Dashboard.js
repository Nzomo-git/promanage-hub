export default function Dashboard() {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
  
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            Revenue: $12,400
          </div>
  
          <div className="bg-white p-6 rounded-xl shadow">
            Users: 1,240
          </div>
  
          <div className="bg-white p-6 rounded-xl shadow">
            Projects: 32
          </div>
        </div>
      </div>
    );
  }