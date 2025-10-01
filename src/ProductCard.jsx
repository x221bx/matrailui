import React, { useState } from 'react';
import {
  Typography,
  Button,
  IconButton,
  Badge,
  styled,
  Card,
  CardContent,
  CardActions,
  Divider,
  Stack,
  Tooltip,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

// Refined primary action button
const AddToCartButton = styled(Button)(() => ({
  backgroundColor: '#2e7d32',
  color: 'white',
  '&:hover': {
    backgroundColor: '#1b5e20',
  },
  textTransform: 'none',
  fontWeight: 'bold',
}));

const ProductCard = () => {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount((prevCount) => prevCount + 1);
  };

  return (
    <Card sx={{ maxWidth: 420, mx: 'auto', borderRadius: 2 }} elevation={4}>
      <CardContent>
        <Stack spacing={1.5}>
          <Typography variant="h5">MUI Pro T‑Shirt</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
            High‑quality premium t‑shirt with a modern cut and comfortable fit.
            Designed for everyday wear with breathable fabric.
          </Typography>
        </Stack>
      </CardContent>
      <Divider />
      <CardActions sx={{ p: 2, pt: 1.5, justifyContent: 'space-between' }}>
        <AddToCartButton
          variant="contained"
          startIcon={
            <Badge badgeContent={cartCount} color="primary">
              <ShoppingCartIcon />
            </Badge>
          }
          onClick={handleAddToCart}
        >
          Add to Cart
        </AddToCartButton>
        <Tooltip title="Add to wishlist">
          <IconButton color="error" aria-label="add to wishlist">
            <FavoriteBorderIcon />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
