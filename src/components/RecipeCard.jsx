import {
  Card,
  CardMedia,
  Typography,
  IconButton,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { removeFavorite, addFavorite, isFavorite } from "../services/favorites";
import { useState } from "react";

function RecipeCard({ recipe }) {
  const navigate = useNavigate();
  const [fav, setFav] = useState(isFavorite(recipe.idMeal));

  const handleFavClick = (e) => {
    e.stopPropagation();

    if (fav) {
      removeFavorite(recipe.idMeal);
    } else {
      addFavorite(recipe);
    }

    setFav(!fav);
  };

  return (
    <Card
      onClick={() => navigate(`/recipe/${recipe.idMeal}`)}
      sx={{
        position: "relative",
        borderRadius: "16px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.4s ease",
        boxShadow: "0 6px 20px rgba(0,0,0,0.15)",

        "&:hover": {
          transform: "translateY(-10px) scale(1.03)",
          boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
        },
      }}
    >
      {/* 🔥 Image */}
      <CardMedia
        component="img"
        height="220"
        image={recipe.strMealThumb}
        alt={recipe.strMeal}
        sx={{
          transition: "transform 0.4s ease",
          "&:hover": {
            transform: "scale(1.1)",
          },
        }}
      />

      {/* 🔥 Gradient Overlay */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "60%",
          background:
            "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
        }}
      />

      {/* 🔥 Content */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          p: 2,
          color: "white",
          width: "100%",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            lineHeight: 1.2,
          }}
        >
          {recipe.strMeal}
        </Typography>

        <Typography
          variant="body2"
          sx={{ opacity: 0.8 }}
        >
          {recipe.strCategory}
        </Typography>
      </Box>

      {/* ❤️ Favorite Button */}
      <IconButton
        onClick={handleFavClick}
        sx={{
          position: "absolute",
          top: 10,
          right: 10,
          background: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(5px)",
          "&:hover": {
            background: "white",
          },
        }}
      >
        <FavoriteIcon color={fav ? "error" : "disabled"} />
      </IconButton>
    </Card>
  );
}

export default RecipeCard;