import { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Grid,
  Box,
  Button,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useNavigate } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import { getFavorites } from "../services/favorites";

function Favorites() {
  const [recipes, setRecipes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setRecipes(getFavorites());
  }, []);

  return (
    <>
      {/* 🔥 HERO HEADER */}
      <Box
        sx={{
          height: "35vh",
          background: "linear-gradient(135deg, #ff7043, #ffab91)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <FavoriteIcon sx={{ fontSize: 50, mb: 1 }} />

        <Typography variant="h3" fontWeight="bold">
          Your Favorites ❤️
        </Typography>

        <Typography sx={{ mt: 1 }}>
          All your saved recipes in one place
        </Typography>
      </Box>

      {/* 🔽 CONTENT */}
      <Container sx={{ mt: -6, mb: 6 }}>
        {/* 🔥 Glass Card */}
        <Box
          sx={{
            backdropFilter: "blur(15px)",
            background: "rgba(255,255,255,0.9)",
            borderRadius: "20px",
            p: 4,
            boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
          }}
        >
          {/* 🔴 Empty State */}
          {recipes.length === 0 ? (
            <Box
              sx={{
                textAlign: "center",
                py: 6,
                color: "text.secondary",
              }}
            >
              <FavoriteIcon sx={{ fontSize: 70, opacity: 0.3 }} />

              <Typography variant="h5" sx={{ mt: 2 }}>
                No favorites yet
              </Typography>

              <Typography sx={{ mt: 1 }}>
                Start exploring and save your favorite recipes ❤️
              </Typography>

              <Button
                variant="contained"
                sx={{
                  mt: 3,
                  borderRadius: "20px",
                  px: 4,
                  background:
                    "linear-gradient(135deg, #ff7043, #ffab91)",
                }}
                onClick={() => navigate("/")}
              >
                Explore Recipes
              </Button>
            </Box>
          ) : (
            <>
              {/* 🔥 Section Title */}
              <Typography
                variant="h4"
                sx={{
                  textAlign: "center",
                  fontWeight: "bold",
                  mb: 4,
                  background:
                    "linear-gradient(45deg, #ff7043, #ffab91)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Saved Recipes
              </Typography>

              {/* 🔥 Grid */}
              <Grid container spacing={4} justifyContent="center">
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
            </>
          )}
        </Box>
      </Container>
    </>
  );
}

export default Favorites;