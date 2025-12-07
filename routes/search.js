const express = require("express");
const router = express.Router();

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// --- 検索結果表示（POSTのみ） ---
router.post("/", async (req, res) => {
  const keyword = req.body.keyword;

  try {
    const blogs = await prisma.blog.findMany({
      where: {
        OR: [
          { title: { contains: keyword } },
          { content: { contains: keyword } },
        ],
      },
      orderBy: { id: "desc" }
    });

    res.render("search", { blogs, keyword });
  } catch (err) {
    console.error(err);
    res.status(500).send("Search Error");
  }
});

module.exports = router;
