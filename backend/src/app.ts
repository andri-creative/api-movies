import express from "express";
import cors from "cors";
import { checkDbConnection } from "./db";
import syncRoute from "./routes/sync.route";
import movieRoute from "./routes/movie.route";
import genreRoute from "./routes/genre.route";
import dashboardRoute from "./routes/dashboard.routes";

const app = express();

app.use(cors());
app.use(express.json());

checkDbConnection();

app.use("/api/v1/", syncRoute);
app.use("/api/v1/", movieRoute);
app.use("/api/v1/", genreRoute);
app.use("/api/v1/dashboard", dashboardRoute);

app.get("/", (req, res) => {
  res.json({
    data: {
      message: "Backend is running",
      success: true,
      timestamp: new Date().toISOString(),
    },
  });
});

export default app;
