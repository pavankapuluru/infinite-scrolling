import { useEffect, useState, useCallback } from "react";
import {
  Container,
  Typography,
  ImageList,
  ImageListItem,
  ImageListItemBar,
  CircularProgress,
  Box,
} from "@mui/material";

export default function App() {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const ACCESS_KEY = "kkwQXZsJBxkLODMSnDgsBTFbRR1yKaTIq1BDU6j0_gY";

  // Make getImages stable and depend on page
  const getImages = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://api.unsplash.com/photos?page=${page}&per_page=15&client_id=${ACCESS_KEY}`
      );
      const data = await res.json();
      setPhotos((prev) => [...prev, ...data]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [page]); // ← page is now properly declared as dependency

  // First effect: load images when page changes
  useEffect(() => {
    getImages();
  }, [getImages]); // ← now depends on the stable getImages

  // Second effect: infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
          document.body.offsetHeight - 200 &&
        !loading
      ) {
        setPage((prev) => prev + 1); // ← use functional update (even better)
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]); // ← loading is correct here

  return (
    <Container sx={{ py: 8 }}>
      <Typography
        variant="h4"
        fontWeight="bold"
        textAlign="center"
        gutterBottom
        sx={{
          background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          mb: 6,
        }}
      >
        Unsplash Infinite Scrolling
      </Typography>

      <ImageList variant="masonry" cols={4} gap={16}>
        {photos.map((p) => (
          <ImageListItem
            key={p.id}
            sx={{
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
              transition: "all 0.4s ease",
              "&:hover": {
                transform: "translateY(-8px)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
              },
            }}
          >
            <img
              src={p.urls.small}
              alt={p.alt_description || "Unsplash photo"}
              loading="lazy"
              style={{ width: "100%", display: "block", borderRadius: "16px" }}
            />
            <ImageListItemBar
              title={p.user.name}
              subtitle={`${p.likes.toLocaleString()} likes`}
              sx={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)",
                borderRadius: "0 0 16px 16px",
              }}
            />
          </ImageListItem>
        ))}
      </ImageList>

      {loading && (
        <Box sx={{ textAlign: "center", py: 6 }}>
          <CircularProgress size={60} thickness={5} />
          <Typography variant="h6" mt={2} color="text.secondary">
            Loading more photos...
          </Typography>
        </Box>
      )}
    </Container>
  );
}
