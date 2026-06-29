import { NextResponse } from "next/server";
import { analyzeProgress } from "@/lib/gemini";

export async function POST(request) {
  try {
    const {
      goal,
      deadline,
      completedTasks,
      remainingTasks,
    } = await request.json();

    const analysis = await analyzeProgress(
      goal,
      deadline,
      completedTasks,
      remainingTasks
    );

    return NextResponse.json({
      success: true,
      analysis,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to analyze progress.",
      },
      {
        status: 500,
      }
    );
  }
}
