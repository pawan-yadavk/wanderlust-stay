const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const axios = require("axios");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
  await mongoose.connect(MONGO_URL);
  console.log("MongoDB connected");

  await Listing.deleteMany({});

  let updatedData = [];

  
  for (let obj of initData.data) {

    const response = await axios.get(
      "https://nominatim.openstreetmap.org/search",
      {
        params: {
          format: "json",
          q: `${obj.location}, ${obj.country}`
        },
        headers: {
          "User-Agent": "wanderlust-app (pawanyadav05102005@gmail.com)"
        }
      }
    );

    if (response.data.length > 0) {
      const lon = response.data[0].lon;
      const lat = response.data[0].lat;

      updatedData.push({
        ...obj,
        geometry: {
          type: "Point",
          coordinates: [Number(lon), Number(lat)]
        }
      });
    }

    
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  await Listing.insertMany(updatedData);
  console.log("Data initialized with different real map locations");

  process.exit();
}

main();