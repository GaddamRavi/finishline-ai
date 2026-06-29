export default function GoalForm({
  goal,
  setGoal,
  deadline,
  setDeadline,
  hours,
  setHours,
  loading,
  generatePlan,
  newGoal,
  hasPlan,
}) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block mb-2 text-gray-300 font-medium">
          Goal
        </label>

        <input
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="Prepare for Kubernetes Interview"
          className="w-full p-4 rounded-xl bg-gray-900 border border-gray-800"
        />
      </div>

      <div>
        <label className="block mb-2 text-gray-300 font-medium">
          Deadline (Days)
        </label>

        <input
          type="number"
          min="1"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          className="w-full p-4 rounded-xl bg-gray-900 border border-gray-800"
        />
      </div>

      <div>
        <label className="block mb-2 text-gray-300 font-medium">
          Available Time Per Day (Hours)
        </label>

        <input
          type="number"
          min="1"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
          className="w-full p-4 rounded-xl bg-gray-900 border border-gray-800"
        />
      </div>

      <div className="flex gap-4">
        <button
          onClick={generatePlan}
          disabled={loading}
          className="bg-white text-black px-8 py-4 rounded-xl font-semibold hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate AI Plan"}
        </button>

        {hasPlan && (
          <button
            onClick={newGoal}
            className="border border-gray-700 px-8 py-4 rounded-xl hover:bg-gray-900 transition"
          >
            + New Goal
          </button>
        )}
      </div>
    </div>
  );
}
