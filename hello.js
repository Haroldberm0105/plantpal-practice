const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Peace Lily", moisture: 30 },
  { name: "Fern", moisture: 18 },
  { name: "Cactus", moisture: 45 },
];

// Changed '>' to '<=' because soil moisture at or below 30 is dry enough to need watering.
function needsWater(list) {
  return list.filter((p) => p.moisture <= 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));