'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass-card p-8 text-center max-w-md">
        <div className="w-12 h-12 bg-red-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
          <span className="text-white font-bold text-lg">!</span>
        </div>
        <h2 className="text-xl font-semibold text-white mb-4">
          Something went wrong
        </h2>
        <p className="text-white text-opacity-70 mb-6">
          We encountered an error while loading your legal companion. Please try again.
        </p>
        <button
          onClick={reset}
          className="btn-primary"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
