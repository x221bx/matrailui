import React, { useState } from 'react';
import ProductCard from '/src/ProductCard.jsx';
import ToDo from '/src/ToDo.jsx';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  CssBaseline,
  Container,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ChecklistIcon from '@mui/icons-material/Checklist';
import StorefrontIcon from '@mui/icons-material/Storefront';

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [view, setView] = useState('products'); // 'products' | 'todo'

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  const handleSelect = (next) => {
    setView(next);
    setDrawerOpen(false);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed">
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={toggleDrawer(true)}
            aria-label="open drawer"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            {view === 'products' ? 'Products' : 'To‑Do List'}
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box sx={{ width: 260 }} role="presentation" onClick={toggleDrawer(false)}>
          <List>
            <ListItemButton selected={view === 'products'} onClick={() => handleSelect('products')}>
              <ListItemIcon>
                <StorefrontIcon />
              </ListItemIcon>
              <ListItemText primary="Products" />
            </ListItemButton>
            <ListItemButton selected={view === 'todo'} onClick={() => handleSelect('todo')}>
              <ListItemIcon>
                <ChecklistIcon />
              </ListItemIcon>
              <ListItemText primary="To‑Do" />
            </ListItemButton>
          </List>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {/* Add top spacing for the fixed AppBar */}
        <Toolbar />
        <Container maxWidth="sm" sx={{ pb: 4 }}>
          {view === 'products' ? <ProductCard /> : <ToDo />}
        </Container>
      </Box>
    </Box>
  );
}

export default App;
