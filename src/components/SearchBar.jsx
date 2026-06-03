import { TextField, Button, Box, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (!query.trim()) return;
    onSearch(query);
  };

  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        width: "100%",
        alignItems: "center",
      }}
    >
      {/* 🔥 Premium Input */}
      <TextField
        fullWidth
        placeholder="Search recipes..."
        variant="outlined"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        sx={{
          background: "rgba(255,255,255,0.9)",
          borderRadius: "12px",

          "& .MuiOutlinedInput-root": {
            borderRadius: "12px",
            transition: "all 0.3s ease",

            "& fieldset": {
              borderColor: "transparent",
            },

            "&:hover fieldset": {
              borderColor: "#ff7043",
            },

            "&.Mui-focused fieldset": {
              borderColor: "#ff7043",
              boxShadow: "0 0 10px rgba(255,112,67,0.3)",
            },
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: "#ff7043" }} />
            </InputAdornment>
          ),
        }}
      />

      {/* 🔥 Premium Button */}
      <Button
        variant="contained"
        onClick={handleSearch}
        sx={{
          height: "56px",
          px: 4,
          borderRadius: "12px",
          fontWeight: "bold",
          background: "linear-gradient(135deg, #ff7043, #ffab91)",
          boxShadow: "0 4px 15px rgba(255,112,67,0.4)",
          transition: "all 0.3s ease",

          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 6px 20px rgba(255,112,67,0.6)",
          },
        }}
      >
        Search
      </Button>
    </Box>
  );
}

export default SearchBar;