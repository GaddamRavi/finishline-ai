export default function Roadmap({ plan, onPlanChange }) {

  function toggleTask(dayIndex, taskIndex) {
    const updatedPlan = structuredClone(plan);

    updatedPlan.days[dayIndex].tasks[taskIndex].completed =
      !updatedPlan.days[dayIndex].tasks[taskIndex].completed;

    let total = 0;
    let completed = 0;

    updatedPlan.days.forEach((day) => {
      day.tasks.forEach((task) => {
        total++;

        if (task.completed) completed++;
      });
    });

    const percentage =
      total === 0 ? 0 : Math.round((completed / total) * 100);

    onPlanChange(updatedPlan, percentage);
  }

  if (!plan) return null;

  return (
    <div className="mt-10 border border-gray-800 rounded-2xl p-6 bg-gray-950">

      <h2 className="text-2xl font-semibold mb-6">
        Your AI Roadmap
      </h2>

      {plan.days.map((day, dayIndex) => (
        <div key={day.day} className="mb-8">

          <h3 className="text-xl font-bold mb-3">
            Day {day.day}
          </h3>

          <div className="space-y-3">

            {day.tasks.map((task, taskIndex) => (
              <label
                key={task.id}
                className="flex items-center gap-3 bg-gray-900 rounded-xl p-3 cursor-pointer hover:bg-gray-800 transition"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(dayIndex, taskIndex)}
                  className="w-5 h-5"
                />

                <span
                  className={
                    task.completed
                      ? "line-through text-gray-500"
                      : ""
                  }
                >
                  {task.title}
                </span>

              </label>
            ))}

          </div>

        </div>
      ))}

    </div>
  );
}
