
import axios from "axios";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { query } = req.query;

  if (!query || query.trim().length < 2) {
    return res.status(200).json({ locations: [] });
  }

  try {
    const { data } = await axios.get(
      "https://bayut17.p.rapidapi.com/autocomplete",
      {
        params: {
          query: query.trim(),
          langs: "en",
        },
        headers: {
          "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
          "X-RapidAPI-Host": "bayut17.p.rapidapi.com",
        },
      }
    );

    console.log("Autocomplete API response:", JSON.stringify(data).slice(0, 3000));

    return res.status(200).json({
      locations: data?.data?.locations || [],
    });
  } catch (error) {
    console.error("Location search error:", {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        message: error.message,
        });
    return res.status(500).json({
      message: "Unable to search locations",
    });
  }
}
