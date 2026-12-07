
import axios from "axios";

export const baseUrl = "https://bayut17.p.rapidapi.com";

export const fetchApi = async (endpoint, params = {}) => {
  try {
    const { data } = await axios.get(`${baseUrl}${endpoint}`, {
      params,
      headers: {
        "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
        "X-RapidAPI-Host": "bayut17.p.rapidapi.com",
      },
    });

    return data;
  } catch (error) {
    console.error("Bayut API Error:", {
      status: error.response?.status,
      response: error.response?.data,
      endpoint,
    });

    throw error;
  }
};
