import { Router, type IRouter } from "express";
import { db, tasksTable, projectsTable, aiLogsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import { AiBreakdownBody } from "@workspace/api-zod";
import { openai } from "@workspace/integrations-openai-ai-server";
import { requireAuth } from "../../middlewares/auth";

const router: IRouter = Router();

router.post("/ai/breakdown", requireAuth, async (req, res): Promise<void> => {
  const parsed = AiBreakdownBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { requirement, projectId } = parsed.data;

  const [project] = await db
    .select()
    .from(projectsTable)
    .where(
      and(
        eq(projectsTable.id, projectId),
        eq(projectsTable.ownerId, req.user!.userId)
      )
    );

  if (!project) {
    res.status(404).json({ error: "Project not found or access denied" });
    return;
  }

  const prompt = `You are an expert project manager and software architect.

Break this requirement into structured software development tasks:

Requirement: ${requirement}

Return JSON only in this exact format (no markdown, no explanation):
{
  "frontend_tasks": ["task 1", "task 2"],
  "backend_tasks": ["task 1", "task 2"],
  "api_tasks": ["task 1", "task 2"],
  "database_tasks": ["task 1", "task 2"],
  "testing_tasks": ["task 1", "task 2"]
}`;

  const response = await openai.chat.completions.create({
    model: "gpt-5-mini",
    max_completion_tokens: 2048,
    messages: [
      { role: "system", content: "Return only valid JSON. No markdown code blocks." },
      { role: "user", content: prompt },
    ],
  });

  const content = response.choices[0]?.message?.content ?? "{}";
  let data: {
    frontend_tasks: string[];
    backend_tasks: string[];
    api_tasks: string[];
    database_tasks: string[];
    testing_tasks: string[];
  };

  try {
    const cleaned = content.replace(/```json|```/g, "").trim();
    data = JSON.parse(cleaned);
  } catch {
    req.log.error({ content }, "Failed to parse AI response");
    res.status(500).json({ error: "Failed to parse AI response" });
    return;
  }

  const categoryMap: Record<string, string> = {
    frontend_tasks: "Frontend",
    backend_tasks: "Backend",
    api_tasks: "API",
    database_tasks: "Database",
    testing_tasks: "Testing",
  };

  for (const [categoryKey, tasks] of Object.entries(data)) {
    const category = categoryMap[categoryKey] ?? categoryKey;
    for (const taskTitle of tasks as string[]) {
      if (typeof taskTitle === "string" && taskTitle.trim()) {
        await db.insert(tasksTable).values({
          title: taskTitle.trim(),
          description: `AI generated from: ${requirement}`,
          category,
          priority: "Medium",
          status: "Pending",
          projectId,
        });
      }
    }
  }

  await db.insert(aiLogsTable).values({
    prompt: requirement,
    response: content,
    userId: req.user!.userId,
    projectId,
  });

  req.log.info({ projectId, userId: req.user!.userId }, "AI breakdown generated");

  res.json({
    message: "AI tasks generated successfully",
    data,
  });
});

export default router;
