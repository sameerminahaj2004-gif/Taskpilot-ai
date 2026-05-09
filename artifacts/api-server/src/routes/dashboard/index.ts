import { Router, type IRouter } from "express";
import { eq, sql } from "drizzle-orm";
import { db, projectsTable, tasksTable } from "@workspace/db";
import { requireAuth } from "../../middlewares/auth";

const router: IRouter = Router();

router.get("/dashboard/stats", requireAuth, async (req, res): Promise<void> => {
  const userId = req.user!.userId;

  const projectStats = await db
    .select({ count: sql<number>`cast(count(*) as int)` })
    .from(projectsTable)
    .where(eq(projectsTable.ownerId, userId));

  const totalProjects = projectStats[0]?.count ?? 0;

  const userProjects = await db
    .select({ id: projectsTable.id })
    .from(projectsTable)
    .where(eq(projectsTable.ownerId, userId));

  if (userProjects.length === 0) {
    res.json({
      totalProjects: 0,
      totalTasks: 0,
      completedTasks: 0,
      pendingTasks: 0,
      inProgressTasks: 0,
      completionRate: 0,
    });
    return;
  }

  const projectIds = userProjects.map((p) => p.id);

  const taskStats = await db
    .select({
      totalTasks: sql<number>`cast(count(*) as int)`,
      completedTasks: sql<number>`cast(sum(case when ${tasksTable.status} = 'Completed' then 1 else 0 end) as int)`,
      pendingTasks: sql<number>`cast(sum(case when ${tasksTable.status} = 'Pending' then 1 else 0 end) as int)`,
      inProgressTasks: sql<number>`cast(sum(case when ${tasksTable.status} = 'In Progress' then 1 else 0 end) as int)`,
    })
    .from(tasksTable)
    .where(sql`${tasksTable.projectId} = ANY(ARRAY[${sql.join(projectIds.map(id => sql`${id}`), sql`, `)}]::integer[])`);

  const stats = taskStats[0] ?? { totalTasks: 0, completedTasks: 0, pendingTasks: 0, inProgressTasks: 0 };
  const total = stats.totalTasks ?? 0;
  const completed = stats.completedTasks ?? 0;

  res.json({
    totalProjects,
    totalTasks: total,
    completedTasks: completed,
    pendingTasks: stats.pendingTasks ?? 0,
    inProgressTasks: stats.inProgressTasks ?? 0,
    completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
  });
});

router.get("/dashboard/activity", requireAuth, async (req, res): Promise<void> => {
  const userId = req.user!.userId;

  const userProjects = await db
    .select({ id: projectsTable.id, title: projectsTable.title, createdAt: projectsTable.createdAt })
    .from(projectsTable)
    .where(eq(projectsTable.ownerId, userId))
    .orderBy(projectsTable.createdAt);

  const projectIds = userProjects.map((p) => p.id);

  const recentTasks =
    projectIds.length > 0
      ? await db
          .select({
            id: tasksTable.id,
            title: tasksTable.title,
            status: tasksTable.status,
            priority: tasksTable.priority,
            createdAt: tasksTable.createdAt,
          })
          .from(tasksTable)
          .where(sql`${tasksTable.projectId} = ANY(ARRAY[${sql.join(projectIds.map(id => sql`${id}`), sql`, `)}]::integer[])`)
          .orderBy(tasksTable.createdAt)
          .limit(20)
      : [];

  const projectActivity = userProjects.slice(-5).map((p) => ({
    id: p.id * 1000,
    type: "project",
    title: `Project created: ${p.title}`,
    description: `New project added to your workspace`,
    createdAt: p.createdAt.toISOString(),
  }));

  const taskActivity = recentTasks.slice(-10).map((t) => ({
    id: t.id,
    type: "task",
    title: `Task: ${t.title}`,
    description: `Status: ${t.status} — Priority: ${t.priority}`,
    createdAt: t.createdAt.toISOString(),
  }));

  const combined = [...projectActivity, ...taskActivity]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 15);

  res.json(combined);
});

router.get("/dashboard/task-breakdown", requireAuth, async (req, res): Promise<void> => {
  const userId = req.user!.userId;

  const userProjects = await db
    .select({ id: projectsTable.id })
    .from(projectsTable)
    .where(eq(projectsTable.ownerId, userId));

  const projectIds = userProjects.map((p) => p.id);

  if (projectIds.length === 0) {
    res.json({ byStatus: [], byPriority: [] });
    return;
  }

  const projectFilter = sql`${tasksTable.projectId} = ANY(ARRAY[${sql.join(projectIds.map(id => sql`${id}`), sql`, `)}]::integer[])`;

  const byStatus = await db
    .select({
      status: tasksTable.status,
      count: sql<number>`cast(count(*) as int)`,
    })
    .from(tasksTable)
    .where(projectFilter)
    .groupBy(tasksTable.status);

  const byPriority = await db
    .select({
      priority: tasksTable.priority,
      count: sql<number>`cast(count(*) as int)`,
    })
    .from(tasksTable)
    .where(projectFilter)
    .groupBy(tasksTable.priority);

  res.json({ byStatus, byPriority });
});

export default router;
