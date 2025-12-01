import { useEffect, useState } from "react";
import { Container, Typography, Grid, Card, CardMedia } from "@mui/material";

export default function App() {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const ACCESS_KEY = "kkwQXZsJBxkLODMSnDgsBTFbRR1yKaTIq1BDU6j0_gY";

  const getImages = async () => {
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
  };

  useEffect(() => {
    getImages();
  }, [page]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 200
      ) {
        setPage(page + 1);
        getImages();
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);

  return (
    <Container sx={{ paddingY: 10 }}>
      <Typography
        variant="h4"
        fontWeight="bold"
        gutterBottom
        textAlign="center"
      >
        Unsplash Infinite Scrolling
      </Typography>

      <Grid container spacing={2}>
        {photos.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <Card sx={{ borderRadius: "12px" }}>
              <CardMedia
                component="img"
                image={p.urls.small}
                alt={p.alt_description}
                sx={{ width: 200, height: 200, objectFit: "cover" }}
              />
            </Card>
          </Grid>
        ))}
      </Grid>

      {loading && (
        <Typography variant="body1" textAlign="center" sx={{ paddingY: 2 }}>
          Loading...
        </Typography>
      )}
    </Container>
  );
}
