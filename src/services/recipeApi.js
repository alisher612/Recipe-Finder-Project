import axios from "axios";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

export const searchRecipes = async (query) => {
  try {
    const response = await axios.get(BASE_URL + query);
    return response.data.meals;
  } catch (error) {
    throw new Error("Failed to fetch recipes");
  }
};