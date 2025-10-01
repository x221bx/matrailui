import React, { useState } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  Checkbox,
  IconButton,
  Stack,
  Typography,
  Divider,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

let nextId = 1;

const ToDo = () => {
  const [items, setItems] = useState([]);
  const [text, setText] = useState('');

  const addItem = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setItems((prev) => [...prev, { id: nextId++, text: trimmed, done: false }]);
    setText('');
  };

  const toggleDone = (id) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, done: !it.done } : it)));
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      addItem();
    }
  };

  const remaining = items.filter((i) => !i.done).length;

  return (
    <Box>
      <Paper sx={{ p: 2.5, borderRadius: 2 }} elevation={3}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          Tasks
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mb: 2 }}>
          <TextField
            fullWidth
            label="Add a task"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKeyDown}
          />
          <Button variant="contained" onClick={addItem} sx={{ whiteSpace: 'nowrap' }}>
            Add
          </Button>
        </Stack>
        <Divider sx={{ mb: 2 }} />
        <List dense>
          {items.map((it) => (
            <ListItem
              key={it.id}
              disablePadding
              secondaryAction={
                <IconButton edge="end" aria-label="delete" onClick={() => removeItem(it.id)}>
                  <DeleteIcon />
                </IconButton>
              }
            >
              <Checkbox edge="start" checked={it.done} onChange={() => toggleDone(it.id)} />
              <ListItemText
                primary={it.text}
                primaryTypographyProps={{
                  sx: it.done ? { textDecoration: 'line-through', color: 'text.secondary' } : undefined,
                }}
              />
            </ListItem>
          ))}
        </List>
        <Typography variant="body2" color="text.secondary">
          {remaining} remaining / {items.length} total
        </Typography>
      </Paper>
    </Box>
  );
};

export default ToDo;
