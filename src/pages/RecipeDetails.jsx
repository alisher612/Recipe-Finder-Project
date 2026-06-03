// return (
//   <>
//     {/* 🔥 HERO IMAGE SECTION */}
//     <Box
//       sx={{
//         height: "50vh",
//         backgroundImage: `url(${recipe.strMealThumb})`,
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         position: "relative",
//         display: "flex",
//         alignItems: "flex-end",
//       }}
//     >
//       {/* Overlay */}
//       <Box
//         sx={{
//           position: "absolute",
//           inset: 0,
//           background:
//             "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.2))",
//         }}
//       />

//       {/* Title + Favorite */}
//       <Box
//         sx={{
//           position: "relative",
//           p: 4,
//           color: "white",
//           width: "100%",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//         }}
//       >
//         <Typography variant="h3" fontWeight="bold">
//           {recipe.strMeal}
//         </Typography>

//         <IconButton onClick={handleFavorite}>
//           <FavoriteIcon
//             sx={{ fontSize: 35 }}
//             color={fav ? "error" : "disabled"}
//           />
//         </IconButton>
//       </Box>
//     </Box>

//     {/* 🔽 CONTENT */}
//     <Container sx={{ mt: -6, mb: 6 }}>
//       {/* 🔥 Glass Card */}
//       <Box
//         sx={{
//           backdropFilter: "blur(15px)",
//           background: "rgba(255,255,255,0.9)",
//           borderRadius: "20px",
//           p: 4,
//           boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
//         }}
//       >
//         {/* 🔙 Back Button */}
//         <Button
//           variant="outlined"
//           sx={{
//             mb: 3,
//             borderRadius: "20px",
//             textTransform: "none",
//           }}
//           onClick={() => navigate("/")}
//         >
//           ← Back to Recipes
//         </Button>

//         {/* Category */}
//         <Typography variant="h6" sx={{ mb: 2 }}>
//           Category: <strong>{recipe.strCategory}</strong>
//         </Typography>

//         {/* 🧩 Grid Layout */}
//         <Box
//           sx={{
//             display: "grid",
//             gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
//             gap: 4,
//           }}
//         >
//           {/* INGREDIENTS */}
//           <Box>
//             <Typography variant="h5" sx={{ mb: 2 }}>
//               Ingredients
//             </Typography>

//             <List>
//               {ingredients.map((item, index) => (
//                 <ListItem
//                   key={index}
//                   sx={{
//                     borderBottom: "1px solid rgba(0,0,0,0.05)",
//                   }}
//                 >
//                   <ListItemText primary={item} />
//                 </ListItem>
//               ))}
//             </List>
//           </Box>

//           {/* INSTRUCTIONS */}
//           <Box>
//             <Typography variant="h5" sx={{ mb: 2 }}>
//               Instructions
//             </Typography>

//             <Typography
//               sx={{
//                 whiteSpace: "pre-line",
//                 lineHeight: 1.8,
//                 color: "text.secondary",
//               }}
//             >
//               {recipe.strInstructions}
//             </Typography>
//           </Box>
//         </Box>

//         {/* 🎥 VIDEO */}
//         {recipe.strYoutube && (
//           <Box sx={{ mt: 5 }}>
//             <Typography variant="h5" sx={{ mb: 2 }}>
//               Video Tutorial
//             </Typography>

//             <Box
//               sx={{
//                 borderRadius: "16px",
//                 overflow: "hidden",
//                 boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
//               }}
//             >
//               <iframe
//                 width="100%"
//                 height="400"
//                 src={`https://www.youtube.com/embed/${recipe.strYoutube.split("v=")[1]}`}
//                 title="Recipe Video"
//                 allowFullScreen
//               />
//             </Box>
//           </Box>
//         )}
//       </Box>
//     </Container>
//   </>
// );




import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Container,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useNavigate, useParams } from "react-router-dom";

const RecipeDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [ingredients, setIngredients] = useState([]);
  const [fav, setFav] = useState(false);

  // 🔥 Fetch recipe from API
  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = await res.json();

        const meal = data.meals[0];
        setRecipe(meal);

        // Extract ingredients
        const ing = [];
        for (let i = 1; i <= 20; i++) {
          if (meal[`strIngredient${i}`]) {
            ing.push(
              `${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`
            );
          }
        }
        setIngredients(ing);

        // Check favorites
        const storedFav = JSON.parse(localStorage.getItem("favorites")) || [];
        setFav(storedFav.some((item) => item.idMeal === meal.idMeal));
      } catch (err) {
        console.error(err);
      }
    };

    fetchRecipe();
  }, [id]);

  // ❤️ Handle favorite toggle
  const handleFavorite = () => {
    let storedFav = JSON.parse(localStorage.getItem("favorites")) || [];

    if (fav) {
      storedFav = storedFav.filter((item) => item.idMeal !== recipe.idMeal);
    } else {
      storedFav.push(recipe);
    }

    localStorage.setItem("favorites", JSON.stringify(storedFav));
    setFav(!fav);
  };

  // ⏳ Loading state
  if (!recipe) return <Typography>Loading...</Typography>;

  return (
    <>
      {/* 🔥 HERO IMAGE */}
      <Box
        sx={{
          height: "50vh",
          backgroundImage: `url(${recipe.strMealThumb})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
          display: "flex",
          alignItems: "flex-end",
        }}
      >
        {/* Overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.2))",
          }}
        />

        {/* Title + Favorite */}
        <Box
          sx={{
            position: "relative",
            p: 4,
            color: "white",
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h3" fontWeight="bold">
            {recipe.strMeal}
          </Typography>

          <IconButton onClick={handleFavorite}>
            <FavoriteIcon
              sx={{ fontSize: 35 }}
              color={fav ? "error" : "disabled"}
            />
          </IconButton>
        </Box>
      </Box>

      {/* 🔽 CONTENT */}
      <Container sx={{ mt: -6, mb: 6 }}>
        <Box
          sx={{
            backdropFilter: "blur(15px)",
            background: "rgba(255,255,255,0.9)",
            borderRadius: "20px",
            p: 4,
            boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
          }}
        >
          {/* 🔙 Back */}
          <Button
            variant="outlined"
            sx={{ mb: 3, borderRadius: "20px", textTransform: "none" }}
            onClick={() => navigate("/")}
          >
            ← Back to Recipes
          </Button>

          {/* Category */}
          <Typography variant="h6" sx={{ mb: 2 }}>
            Category: <strong>{recipe.strCategory}</strong>
          </Typography>

          {/* Grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: 4,
            }}
          >
            {/* Ingredients */}
            <Box>
              <Typography variant="h5" sx={{ mb: 2 }}>
                Ingredients
              </Typography>

              <List>
                {ingredients.map((item, index) => (
                  <ListItem key={index}>
                    <ListItemText primary={item} />
                  </ListItem>
                ))}
              </List>
            </Box>

            {/* Instructions */}
            <Box>
              <Typography variant="h5" sx={{ mb: 2 }}>
                Instructions
              </Typography>

              <Typography
                sx={{
                  whiteSpace: "pre-line",
                  lineHeight: 1.8,
                  color: "text.secondary",
                }}
              >
                {recipe.strInstructions}
              </Typography>
            </Box>
          </Box>

          {/* 🎥 Video */}
          {recipe.strYoutube && (
            <Box sx={{ mt: 5 }}>
              <Typography variant="h5" sx={{ mb: 2 }}>
                Video Tutorial
              </Typography>

              <Box
                sx={{
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
                }}
              >
                <iframe
                  width="100%"
                  height="400"
                  src={`https://www.youtube.com/embed/${
                    recipe.strYoutube.split("v=")[1]
                  }`}
                  title="Recipe Video"
                  allowFullScreen
                />
              </Box>
            </Box>
          )}
        </Box>
      </Container>
    </>
  );
};

export default RecipeDetails;