const express = require("express");
const logger = require("./middleware/logger");
const { notFound, errorHandler } = require("./middleware/error");

const guestsRoutes = require("./routes/guests.routes");
const roomsRoutes = require("./routes/rooms.routes");
const bookingsRoutes = require("./routes/bookings.routes");

const app = express();

// core middleware
app.use(express.json());
app.use(logger);

// health
app.get("/", (req, res) => res.json({ status: "ok" }));

// routes (mounted under /api/*)
app.use("/api/guests", guestsRoutes);
app.use("/api/rooms", roomsRoutes);
app.use("/api/bookings", bookingsRoutes);

// errors
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
