function simulate(data, delayMs, failChance = 0) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < failChance) {
        reject(new Error("Service unavailable"));
      } else {
        resolve(data);
      }
    }, delayMs);
  });
}

async function getBellSchedule() {
  return simulate(
    ["Period 1: 8:00 AM", "Period 2: 9:00 AM", "Lunch: 11:30 AM", "Dismissal: 3:00 PM"],
    800,
    0
  );
}

async function getAnnouncements() {
  return simulate(
    ["Club fair this Friday in the gym", "No school on Monday"],
    1200,
    0
  );
}

async function getLunchMenu() {
  return simulate(
    ["Cheese Pizza", "Chicken Caesar Salad", "Apple Slices & Milk"],
    1500,
    0
  );
}

module.exports = {
  simulate,
  getBellSchedule,
  getAnnouncements,
  getLunchMenu,
};
