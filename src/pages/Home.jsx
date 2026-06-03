import { useState } from "react";
import {
  Container,
  CircularProgress,
  Box,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import RecipeList from "../components/RecipeList";
import { searchRecipes } from "../services/recipeApi";

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  const handleSearch = async () => {
    if (!query.trim()) return;

    try {
      setLoading(true);
      setError("");

      const data = await searchRecipes(query);

      if (!data) {
        setRecipes([]);
        setError("No recipes found.");
      } else {
        setRecipes(data);
      }
    } catch {
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* 🔥 PREMIUM HERO */}
      <Box
        sx={{
          minHeight: "100vh",
          width: "100%",
          position: "relative",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1498837167922-ddd27525d352')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* DARK OVERLAY */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6))",
          }}
        />

        {/* GLASS CARD */}
        <Box
          sx={{
            position: "relative",
            backdropFilter: "blur(15px)",
            background: "rgba(255,255,255,0.1)",
            borderRadius: "20px",
            p: 5,
            width: "90%",
            maxWidth: "600px",
            textAlign: "center",
            color: "white",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          }}
        >
          <Typography variant="h3" fontWeight="bold">
            Find Your Perfect Recipe 🍽️
          </Typography>

          <Typography sx={{ mt: 2, mb: 4 }}>
            Explore thousands of recipes with a modern experience
          </Typography>

          {/* 🔍 PREMIUM SEARCH */}
          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              fullWidth
              placeholder="Search recipes..."
              variant="outlined"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              sx={{
                backgroundColor: "white",
                borderRadius: "8px",
              }}
            />

            <Button
              variant="contained"
              onClick={handleSearch}
              sx={{
                px: 4,
                borderRadius: "8px",
                fontWeight: "bold",
              }}
            >
              Search
            </Button>
          </Box>
        </Box>
      </Box>

      {/* 🔽 RESULTS SECTION */}
      <Container sx={{ mt: 6 }}>
        {error && (
          <Typography
            sx={{
              textAlign: "center",
              color: "error.main",
              fontWeight: "bold",
            }}
          >
            {error}
          </Typography>
        )}

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
            <CircularProgress />
          </Box>
        ) : (
          <RecipeList recipes={recipes} />
        )}
      </Container>
    </>
  );
}

export default Home;