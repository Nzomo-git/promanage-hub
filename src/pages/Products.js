export default function Products() {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">Products</h1>
  
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="p-4 border rounded">
            Laptop - $1200
          </div>
          <div className="p-4 border rounded">
            Phone - $800
          </div>
        </div>
      </div>
    );
  }