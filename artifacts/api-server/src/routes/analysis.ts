import { Router } from "express";
import { AnalyzeCareerBody } from "@workspace/api-zod";
import { runAnalysisPipeline } from "../lib/analysis/pipeline.js";
import { db } from "@workspace/db";
import { userCounterTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.post("/analyze", async (req, res) => {
  const parsed = AnalyzeCareerBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const ud = parsed.data as Parameters<typeof runAnalysisPipeline>[0];

  try {
    const result = await runAnalysisPipeline(ud);

    // Increment total user counter (fire-and-forget, no PII stored)
    try {
      const rows = await db.select().from(userCounterTable).where(eq(userCounterTable.id, 1));
      if (rows.length === 0) {
        await db.insert(userCounterTable).values({ id: 1, total: 1 });
      } else {
        await db
          .update(userCounterTable)
          .set({ total: (rows[0].total ?? 0) + 1 })
          .where(eq(userCounterTable.id, 1));
      }
    } catch {
      // Non-fatal — counter failure should not block the analysis result
    }

    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Analysis pipeline error");
    res.status(500).json({ error: "Analysis failed" });
  }
});

export default router;
