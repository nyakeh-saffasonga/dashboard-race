const path = require("path");
const express = require("express");
const {
  getBellSchedule,
  getAnnouncements,
  getLunchMenu,
} = require("./dataService");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  res.redirect("/parallel");
});

app.get("/sequential", async (req, res) => {
  const start = performance.now();

  const bellSchedule = await getBellSchedule();

  let announcements;
  try {
    announcements = await getAnnouncements();
  } catch (err) {
    announcements = ["Announcements unavailable right now."];
  }

  let lunchMenu;
  try {
    lunchMenu = await getLunchMenu();
  } catch (err) {
    lunchMenu = ["Lunch menu unavailable right now."];
  }

  const loadTime = Math.round(performance.now() - start);

  res.render("dashboard", {
    routeName: "Sequential",
    loadTime,
    bellSchedule,
    announcements,
    lunchMenu,
  });
});

app.get("/parallel", async (req, res) => {
  const start = performance.now();

  const [bellSchedule, announcements, lunchMenu] = await Promise.all([
    getBellSchedule(),
    getAnnouncements().catch(() => ["Announcements unavailable right now."]),
    getLunchMenu().catch(() => ["Lunch menu unavailable right now."]),
  ]);

  const loadTime = Math.round(performance.now() - start);

  res.render("dashboard", {
    routeName: "Parallel",
    loadTime,
    bellSchedule,
    announcements,
    lunchMenu,
  });
});

app.use((req, res) => {
  res.status(404).render("error", {
    statusCode: 404,
    message: "Page not found.",
  });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(503).render("error", {
    statusCode: 503,
    message: "The Bell Schedule is down, so the dashboard cannot load right now.",
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
