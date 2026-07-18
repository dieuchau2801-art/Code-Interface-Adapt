import { Router } from "express";
import { SubmitFeedbackBody } from "@workspace/api-zod";
import { db, feedbackTable } from "@workspace/db";

const router = Router();

router.post("/", async (req, res) => {
  const parsed = SubmitFeedbackBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid feedback data" });
    return;
  }

  const { rating, userName, comment } = parsed.data;

  try {
    await db.insert(feedbackTable).values({
      rating,
      user_name: userName ?? null,
      feedback: comment ?? null,
    });
    res.status(201).json({ success: true, message: "Cảm ơn bạn đã đánh giá!" });
  } catch (err) {
    req.log.error({ err }, "Feedback insert error");
    res.status(500).json({ error: "Could not save feedback" });
  }
});

export default router;
