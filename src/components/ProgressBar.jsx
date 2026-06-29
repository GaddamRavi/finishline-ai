export default function ProgressBar({ progress }) {
  let message = "🚀 Let's get started!";

  if (progress >= 25) {
    message = "💪 Keep going!";
  }

  if (progress >= 50) {
    message = "🔥 Great progress!";
  }

  if (progress >= 75) {
    message = "🎯 Almost there!";
  }

  if (progress === 100) {
    message = "🏆 Goal Completed!";
  }

  return (
    <div className="mt-8 border border-gray-800 rounded-2xl p-6 bg-gray-950">

      <h2 className="text-2xl font-semibold mb-6">
        Today's Progress
      </h2>

      <div className="w-full bg-gray-800 rounded-full h-5">

        <div
          className="bg-green-500 h-5 rounded-full transition-all duration-500"
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

      <p className="mt-5 text-lg font-medium">

        {progress}% Completed

      </p>

      <p className="mt-2 text-gray-400">

        {message}

      </p>

    </div>
  );
}
