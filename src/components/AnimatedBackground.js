export default function AnimatedBackground() {
    return (
      <div className="absolute inset-0 overflow-hidden -z-10 bg-slate-900">
  
        {/* Circle 1 */}
        <div className="w-72 h-72 bg-blue-500 rounded-full opacity-30 
          absolute top-10 left-10 animate-pulse blur-2xl"></div>
  
        {/* Circle 2 */}
        <div className="w-96 h-96 bg-purple-500 rounded-full opacity-20 
          absolute bottom-10 right-10 animate-bounce blur-3xl"></div>
  
        {/* Circle 3 */}
        <div className="w-60 h-60 bg-pink-500 rounded-full opacity-20 
          absolute top-1/2 left-1/3 animate-ping blur-2xl"></div>
  
      </div>
    );
  }