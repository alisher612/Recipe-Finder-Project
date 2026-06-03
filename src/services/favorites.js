const KEY = "favorites";

export const getFavorites = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const addFavorite = (recipe) => {
  const favorites = getFavorites();

  if (!favorites.find((item) => item.idMeal === recipe.idMeal)) {
    favorites.push(recipe);
    localStorage.setItem(KEY, JSON.stringify(favorites));
  }
};

export const removeFavorite = (id) => {
  const updated = getFavorites().filter((item) => item.idMeal !== id);
  localStorage.setItem(KEY, JSON.stringify(updated));
};

export const isFavorite = (id) => {
  return getFavorites().some((item) => item.idMeal === id);
};