import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

app.get("/test-tmdb", async (req, res) => {
  try {
    const response = await axios.get(
      "https://api.themoviedb.org/3/movie/popular",
      {
        params: {
          api_key: process.env.TMDB_API_KEY
        }
      }
    );

    res.json(response.data.results.slice(0, 5));
  } catch (error) {
    res.status(500).json({
      message: "TMDB API error",
      error: error.response?.data || error.message
    });
  }
});

app.listen(process.env.PORT, () => {
  console.log("Server running at http://localhost:" + process.env.PORT); });
