const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ status: "ok" });
});

const guestsRouter = require("./routes/guests");
app.use("/api/guests", guestsRouter);

const roomsRouter = require("./routes/rooms");
app.use("/api/rooms", roomsRouter);

const bookingsRouter = require("./routes/bookings");
app.use("/api/bookings", bookingsRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
