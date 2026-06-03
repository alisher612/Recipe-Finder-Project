import { Grid, Typography, Box } from "@mui/material";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import RecipeCard from "./RecipeCard";

function RecipeList({ recipes }) {
  // 🔴 Premium Empty State
  if (!recipes || recipes.length === 0) {
    return (
      <Box
        sx={{
          mt: 8,
          textAlign: "center",
          color: "text.secondary",
        }}
      >
        <RestaurantMenuIcon sx={{ fontSize: 60, opacity: 0.3 }} />

        <Typography variant="h5" sx={{ mt: 2 }}>
          No recipes found
        </Typography>

        <Typography sx={{ mt: 1 }}>
          Try searching for "chicken", "pasta", or "rice"
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 6 }}>
      {/* 🔥 Section Title */}
      <Typography
        variant="h4"
        sx={{
          textAlign: "center",
          fontWeight: "bold",
          mb: 4,
          background: "linear-gradient(45deg, #ff7043, #ffab91)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Recipes You’ll Love 🍴
      </Typography>

      {/* 🔥 Responsive Grid */}
      <Grid
        container
        spacing={4}
        justifyContent="center"
      >
        {recipes.map((recipe) => (
          <Grid
            item
            key={recipe.idMeal}
            xs={12}
            sm={6}
            md={4}
            lg={3}
          >
            <RecipeCard recipe={recipe} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default RecipeList;