const express = require("express");
const router = express.Router();

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// --- メインページ（一覧） ---
router.get("/", async (req, res) => {
  try {
    const blogs = await prisma.blog.findMany({
      orderBy: { id: "desc" }
    });

    res.render("index", { blogs });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// --- 新規投稿 ---
router.post("/add", async (req, res) => {
  const { title, date, content } = req.body;

  try {
    await prisma.blog.create({
      data: { title, date, content }
    });

    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Add Error");
  }
});

module.exports = router;
