import { NextResponse } from "next/server";
import { generatePlan } from "@/lib/gemini";

export async function POST(request) {
  try {
    const { goal, deadline, hours } = await request.json();

    const plan = await generatePlan(goal, deadline, hours);

    return NextResponse.json({
      success: true,
      plan,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to generate plan.",
      },
      {
        status: 500,
      }
    );
  }
}
