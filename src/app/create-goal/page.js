"use client";
import {
  saveGoal,
  getLatestGoal,
  updateGoal,
} from "@/lib/firestore";
import { useState, useEffect } from "react";
import AIAnalysis from "@/components/AIAnalysis";
import GoalForm from "@/components/GoalForm";
import Roadmap from "@/components/Roadmap";
import ProgressBar from "@/components/ProgressBar";

export default function CreateGoal() {
   const [goalId, setGoalId] = useState(null);
  const [goal, setGoal] = useState("");
  const [deadline, setDeadline] = useState("");
  const [hours, setHours] = useState("");
  const [analysis, setAnalysis] = useState("");
const [analysisLoading, setAnalysisLoading] = useState(false);
  const [loading, setLoading] = useState(false);

  const [plan, setPlan] = useState(null);

  const [progress, setProgress] = useState(0);
async function handlePlanChange(updatedPlan, updatedProgress) {

    setPlan(updatedPlan);
    setProgress(updatedProgress);

    if (!goalId) return;

    await updateGoal(goalId, {
        plan: updatedPlan,
        progress: updatedProgress,
    });
}
  async function analyzeMyProgress() {

  const completedTasks = [];
  const remainingTasks = [];

  plan.days.forEach((day) => {
    day.tasks.forEach((task) => {
      if (task.completed)
        completedTasks.push(task.title);
      else
        remainingTasks.push(task.title);
    });
  });

  try {

    setAnalysisLoading(true);

    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        goal,
        deadline,
        completedTasks,
        remainingTasks,
      }),
    });

    const data = await response.json();
	  console.log("AI Response:", data);
console.log("Plan:", data.plan);
console.log("Plan Type:", typeof data.plan);

    if (data.success) {
      setAnalysis(data.analysis);
    }

  } catch (error) {
    console.error(error);
  } finally {
    setAnalysisLoading(false);
  }
}
useEffect(() => {
  if (!plan) return;

  if (progress === 0) return;

  const timer = setTimeout(() => {
    analyzeMyProgress();
  }, 1000);

  return () => clearTimeout(timer);
}, [progress]);
function newGoal() {
    setGoal("");
    setDeadline("");
    setHours("");

    setPlan(null);
    setProgress(0);

    setAnalysis("");
    setGoalId(null);
  }
async function generatePlan() {
  try {
    setLoading(true);

    const response = await fetch("/api/generate-plan", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        goal,
        deadline,
        hours,
      }),
    });

    const data = await response.json();

    if (data.success) {
      setPlan(data.plan);
      setProgress(0);

      const id = await saveGoal({
        goal,
        deadline: Number(deadline),
        hours: Number(hours),
        plan: data.plan,
        progress: 0,
      });

      setGoalId(id);
    } else {
      alert("Unable to generate AI plan.");
    }
  } catch (error) {
    console.error(error);
    alert("Something went wrong.");
  } finally {
    setLoading(false);
  }
}
useEffect(() => {
  async function loadGoal() {
    const latest = await getLatestGoal();

    if (!latest) return;

    setGoal(latest.goal);
    setDeadline(latest.deadline);
    setHours(latest.hours);
    setPlan(latest.plan);
    setProgress(latest.progress || 0);
	  setGoalId(latest.id);
  }

  loadGoal();
}, []);
  return (
    <main className="min-h-screen bg-black text-white px-6 py-12">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-5xl font-bold mb-10">

          Create Your AI Plan

        </h1>

<GoalForm
  goal={goal}
  setGoal={setGoal}
  deadline={deadline}
  setDeadline={setDeadline}
  hours={hours}
  setHours={setHours}
  loading={loading}
  generatePlan={generatePlan}
  newGoal={newGoal}
  hasPlan={!!plan}
/>
        {plan && (
          <>
                   <Roadmap
    plan={plan}
    setPlan={setPlan}
    setProgress={setProgress}
    onPlanChange={handlePlanChange}
/>
		<ProgressBar progress={progress} />


		<AIAnalysis
  analysis={analysis}
  loading={analysisLoading}
/>
          </>
        )}

      </div>

    </main>
  );
}
