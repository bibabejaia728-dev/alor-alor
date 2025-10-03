const { getFrenchStreamURL } = require("../utils/fetchFrenchStream");

let cachedURL = "";
let lastUpdated = 0;

async function refreshURL() {
  cachedURL = await getFrenchStreamURL();
  lastUpdated = Date.now();
  console.log("URL mise à jour :", cachedURL);
}

// Mise à jour toutes les 23h
setInterval(refreshURL, 23 * 60 * 60 * 1000);
refreshURL();

export default async function handler(req, res) {
  res.status(200).json({ url: cachedURL });
}
