import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
} from "@mui/material";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import FavoriteIcon from "@mui/icons-material/Favorite";
import HomeIcon from "@mui/icons-material/Home";
import { useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: "Home", path: "/", icon: <HomeIcon /> },
    { label: "Favorites", path: "/favorites", icon: <FavoriteIcon /> },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backdropFilter: "blur(10px)",
        background: "rgba(0,0,0,0.6)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* 🔥 Logo Section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            cursor: "pointer",
          }}
          onClick={() => navigate("/")}
        >
          {/* 🔥 Icon Badge */}
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #ff7043, #ffab91)",
              boxShadow: "0 4px 15px rgba(255,112,67,0.4)",
            }}
          >
            <RestaurantMenuIcon sx={{ color: "white" }} />
          </Box>

          {/* 🔥 Gradient Logo Text */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              letterSpacing: "1px",
              background: "linear-gradient(45deg, #ff7043, #ffab91)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            RecipeFinder
          </Typography>
        </Box>

        {/* 🔥 Navigation Links */}
        <Box sx={{ display: "flex", gap: 2 }}>
          {navItems.map((item) => (
            <Button
              key={item.label}
              startIcon={item.icon}
              onClick={() => navigate(item.path)}
              sx={{
                color: "white",
                borderRadius: "8px",
                px: 2,
                backgroundColor:
                  location.pathname === item.path
                    ? "rgba(255,255,255,0.15)"
                    : "transparent",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.2)",
                },
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>

        {/* 🔥 Right Side (CTA Button) */}
        <Button
          variant="contained"
          sx={{
            background: "linear-gradient(45deg, #ff7043, #ffab91)",
            borderRadius: "20px",
            px: 3,
            fontWeight: "bold",
            "&:hover": {
              opacity: 0.9,
            },
          }}
          onClick={() => navigate("/")}
        >
          Explore
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;