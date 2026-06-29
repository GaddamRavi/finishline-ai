import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function generatePlan(goal, deadline, hours) {
  const prompt = `
You are an expert productivity coach.

Goal: ${goal}
Deadline: ${deadline} days
Hours Per Day: ${hours}

Return ONLY raw JSON.

Do NOT use markdown.
Do NOT wrap the response in \`\`\`json.
Do NOT add explanations.

{
  "days": [
    {
      "day": 1,
      "tasks": [
        {
          "id": 1,
          "title": "Task name",
          "completed": false
        }
      ]
    }
  ]
}
`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.3,
  });

  let content = completion.choices[0].message.content;

  console.log(content);

  content = content
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(content);
}
export async function analyzeProgress(
  goal,
  deadline,
  completedTasks,
  remainingTasks
) {
  const prompt = `
You are an expert productivity coach.

Goal:
${goal}

Deadline:
${deadline} days

Completed Tasks:
${completedTasks}

Remaining Tasks:
${remainingTasks}

Give a short analysis.

Return ONLY 3 sections:

✅ Progress
⚠ Risk
💡 Recommendation

Keep it under 100 words.
`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.3,
  });

  return completion.choices[0].message.content;
}
