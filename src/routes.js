const router = require("express").Router();
const provider = require("./provider");

router.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message || "Hi!";
    const reply = await provider.askAI(userMessage);

    res.json({
      success: true,
      reply: reply,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;
