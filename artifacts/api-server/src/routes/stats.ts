import { Router } from "express";
import { db, feedbackTable, userCounterTable } from "@workspace/db";
import { eq, avg, count } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  try {
    // Total users (from counter)
    const counterRows = await db.select().from(userCounterTable).where(eq(userCounterTable.id, 1));
    const totalUsers = counterRows.length > 0 ? (counterRows[0].total ?? 0) : 0;

    // Feedback stats
    const feedbackStats = await db
      .select({
        avgRating: avg(feedbackTable.rating),
        totalReviews: count(feedbackTable.id),
      })
      .from(feedbackTable);

    const row = feedbackStats[0];
    const totalReviews = Number(row?.totalReviews ?? 0);
    const rawAvg = row?.avgRating ? parseFloat(row.avgRating as string) : null;
    const avgRating = rawAvg !== null ? Math.round(rawAvg * 10) / 10 : null;

    res.json({ totalUsers, avgRating, totalReviews });
  } catch (err) {
    req.log.error({ err }, "Stats error");
    res.status(500).json({ error: "Could not fetch stats" });
  }
});

export default router;
