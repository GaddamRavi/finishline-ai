import { ArrowRight, Brain, Target, Clock } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 py-20">

        <div className="text-center">
          <div className="inline-block px-4 py-2 rounded-full border border-gray-700 text-sm mb-6">
            AI-Powered Productivity Companion
          </div>

          <h1 className="text-6xl font-bold mb-6">
            FinishLine AI
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Stop Missing Deadlines. Start Finishing Goals.
            An AI companion that helps you plan, prioritize,
            and complete tasks before it's too late.
          </p>

	  <Link href="/create-goal">
  <button className="bg-white text-black px-8 py-4 rounded-xl font-semibold flex items-center gap-2 mx-auto hover:scale-105 transition">
    Create My Plan
  </button>
</Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-20">

          <div className="border border-gray-800 rounded-2xl p-6">
            <Brain size={40} />
            <h3 className="text-xl font-semibold mt-4">
              AI Planning
            </h3>
            <p className="text-gray-400 mt-2">
              Break large goals into actionable daily tasks.
            </p>
          </div>

          <div className="border border-gray-800 rounded-2xl p-6">
            <Clock size={40} />
            <h3 className="text-xl font-semibold mt-4">
              Risk Prediction
            </h3>
            <p className="text-gray-400 mt-2">
              Predict missed deadlines before they happen.
            </p>
          </div>

          <div className="border border-gray-800 rounded-2xl p-6">
            <Target size={40} />
            <h3 className="text-xl font-semibold mt-4">
              Daily Focus
            </h3>
            <p className="text-gray-400 mt-2">
              Know exactly what to work on today.
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}
