import { Router, type IRouter } from "express";
import { eq, and, sql } from "drizzle-orm";
import { db, projectsTable, tasksTable } from "@workspace/db";
import {
  CreateProjectBody,
  UpdateProjectBody,
  GetProjectParams,
  UpdateProjectParams,
  DeleteProjectParams,
} from "@workspace/api-zod";
import { requireAuth } from "../../middlewares/auth";

const router: IRouter = Router();

router.get("/projects", requireAuth, async (req, res): Promise<void> => {
  const userId = req.user!.userId;

  const projects = await db
    .select({
      id: projectsTable.id,
      title: projectsTable.title,
      description: projectsTable.description,
      status: projectsTable.status,
      ownerId: projectsTable.ownerId,
      createdAt: projectsTable.createdAt,
      taskCount: sql<number>`cast(count(${tasksTable.id}) as int)`,
      completedTaskCount: sql<number>`cast(sum(case when ${tasksTable.status} = 'Completed' then 1 else 0 end) as int)`,
    })
    .from(projectsTable)
    .leftJoin(tasksTable, eq(tasksTable.projectId, projectsTable.id))
    .where(eq(projectsTable.ownerId, userId))
    .groupBy(projectsTable.id)
    .orderBy(projectsTable.createdAt);

  res.json(
    projects.map((p) => ({
      ...p,
      createdAt: p.createdAt.toISOString(),
      taskCount: p.taskCount ?? 0,
      completedTaskCount: p.completedTaskCount ?? 0,
    }))
  );
});

router.post("/projects", requireAuth, async (req, res): Promise<void> => {
  const parsed = CreateProjectBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [project] = await db
    .insert(projectsTable)
    .values({ ...parsed.data, ownerId: req.user!.userId })
    .returning();

  res.status(201).json({
    ...project,
    createdAt: project.createdAt.toISOString(),
    taskCount: 0,
    completedTaskCount: 0,
  });
});

router.get("/projects/:id", requireAuth, async (req, res): Promise<void> => {
  const params = GetProjectParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [project] = await db
    .select()
    .from(projectsTable)
    .where(
      and(
        eq(projectsTable.id, params.data.id),
        eq(projectsTable.ownerId, req.user!.userId)
      )
    );

  if (!project) {
    res.status(404).json({ error: "Project not found" });
    return;
  }

  const tasks = await db
    .select()
    .from(tasksTable)
    .where(eq(tasksTable.projectId, project.id))
    .orderBy(tasksTable.createdAt);

  res.json({
    ...project,
    createdAt: project.createdAt.toISOString(),
    tasks: tasks.map((t) => ({ ...t, createdAt: t.createdAt.toISOString() })),
  });
});

router.patch("/projects/:id", requireAuth, async (req, res): Promise<void> => {
  const params = UpdateProjectParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateProjectBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const updates: Record<string, unknown> = {};
  if (parsed.data.title != null) updates.title = parsed.data.title;
  if (parsed.data.description !== undefined) updates.description = parsed.data.description;
  if (parsed.data.status != null) updates.status = parsed.data.status;

  const [project] = await db
    .update(projectsTable)
    .set(updates)
    .where(
      and(
        eq(projectsTable.id, params.data.id),
        eq(projectsTable.ownerId, req.user!.userId)
      )
    )
    .returning();

  if (!project) {
    res.status(404).json({ error: "Project not found" });
    return;
  }

  const taskRows = await db.select({
    taskCount: sql<number>`cast(count(*) as int)`,
    completedTaskCount: sql<number>`cast(sum(case when ${tasksTable.status} = 'Completed' then 1 else 0 end) as int)`,
  }).from(tasksTable).where(eq(tasksTable.projectId, project.id));

  res.json({
    ...project,
    createdAt: project.createdAt.toISOString(),
    taskCount: taskRows[0]?.taskCount ?? 0,
    completedTaskCount: taskRows[0]?.completedTaskCount ?? 0,
  });
});

router.delete("/projects/:id", requireAuth, async (req, res): Promise<void> => {
  const params = DeleteProjectParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [project] = await db
    .delete(projectsTable)
    .where(
      and(
        eq(projectsTable.id, params.data.id),
        eq(projectsTable.ownerId, req.user!.userId)
      )
    )
    .returning();

  if (!project) {
    res.status(404).json({ error: "Project not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;
