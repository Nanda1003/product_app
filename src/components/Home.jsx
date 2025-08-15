import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Grid,
  Box
} from '@mui/material';
import { styled } from '@mui/material/styles';

// Create a custom styled Card component for a more modern look
const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[4],
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: theme.shadows[8],
  },
}));

// Create a styled CardMedia for consistent image sizing and placement
const StyledCardMedia = styled(CardMedia)({
  paddingTop: '60%', // 16:9 aspect ratio
  objectFit: 'cover',
});

const ProductCard = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    axios
      .get('http://localhost:3500/products')
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log('Error', err);
      });
  }, []);

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Typography
        variant="h4"
        component="h1"
        sx={{
          color: 'black',
          textAlign: 'center',
          mb: 4,
          fontWeight: 'bold',
        }}
      >
        Products
      </Typography>
      <Grid container spacing={4} justifyContent="center">
        {products.map((product, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <StyledCard>
              <StyledCardMedia
                image={product.imageUrl || product.image_url} // Use both for consistency
                title={product.title}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h6" component="div">
                  {product.title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 3, // Limit to 3 lines
                    WebkitBoxOrient: 'vertical',
                  }}
                >
                  {product.description}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mt: 2,
                    color: product.status === 'Available' ? 'green' : 'orange',
                    fontWeight: 'bold',
                  }}
                >
                  {product.status}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: 'center', p: 2 }}>
                <Button variant="contained" size="small" color="primary">
                  Buy Now
                </Button>
                <Button variant="outlined" size="small" color="primary">
                  Learn More
                </Button>
              </CardActions>
            </StyledCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductCard;