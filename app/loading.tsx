export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="glass-card p-8 text-center">
        <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg mx-auto mb-4 flex items-center justify-center animate-pulse-slow">
          <span className="text-white font-bold text-lg">Z</span>
        </div>
        <h2 className="text-xl font-semibold text-white mb-2">Loading Zara's Rights Cards</h2>
        <p className="text-white text-opacity-70">Preparing your legal companion...</p>
      </div>
    </div>
  );
}
