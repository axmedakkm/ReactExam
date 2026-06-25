import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

const API_URL = 'https://to-dos-api.softclub.tj/api/categories';

const Blog1 = () => {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);

  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });

  const fetchTodos = async () => {
    try {
      const response = await axios.get('https://to-dos-api.softclub.tj/api/categories');
      setTodos(Array.isArray(response.data) ? response.data : (response.data.data || []));
    } catch (error) {
      console.error('Хатогӣ дар гирифтани маълумот:', error);
    }
  };

  const handleAdd = async () => {
    try {
      await axios.post('https://to-dos-api.softclub.tj/api/categories', { name: "Номи нав" });
      fetchTodos();
    } catch (error) {
      console.error('Хатогӣ ҳангоми илова кардан:', error);
    }
  };


  useEffect(() => {
    fetchTodos();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await axios.post(API_URL, { name: title });
      setTitle('');
      fetchTodos(); 
    } catch (error) {
      console.error('Ошибка при создании:', error);
    }
  };

  const handleUpdate = async (id) => {
    if (!editTitle.trim()) return;
    try {
      await axios.put(`${API_URL}/${id}`, { name: editTitle });

      setEditingId(null);
      setEditTitle('');
      fetchTodos(); 
    } catch (error) {
      console.error('Хатогӣ ҳангоми таҳрир:', error);
      alert('Таҳрир нашуд! Шояд API ID-ро дар формати дигар интизор аст.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`).catch(async (err) => {
        if (err.response && err.response.status === 405) {
          return await axios.delete(`${API_URL}?id=${id}`);
        }
        throw err;
      });
      fetchTodos();
    } catch (error) {
      console.error('Ошибка при удалении:', error);
      setTodos((prev) => prev.filter(item => item.id !== id));
    }
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.name || todo.title || '');
  };

  const handleOpenDialog = (todo) => {
    setSelectedTodo(todo);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedTodo(null);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    console.log('Отправка формы обратной связи:', contactForm);
    alert('Сообщение успешно отправлено!');
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  const safeTodos = Array.isArray(todos) ? todos : [];
  const filteredTodos = safeTodos.filter((todo) => {
    const currentName = (todo.name || todo.title || '').toLowerCase();
    return currentName.includes(searchQuery.toLowerCase());
  });

  return (
    <Box
      sx={{
        color: '#ffffff',
        minHeight: '100vh',
        py: 6,
        px: { xs: 2, sm: 4, md: 8 },
        width: '100%',
        boxSizing: 'border-box',
        fontFamily: 'sans-serif'
      }}
    >
      <Box sx={{ maxWidth: '1200px', width: '100%', mx: 'auto' }}>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 6, flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="h2" sx={{ fontWeight: 'bold', fontSize: { xs: '2.5rem', md: '4rem' } }}>
            Blog
          </Typography>

          <TextField
            placeholder="Поиск..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{ ...inputStyles, width: { xs: '100%', sm: '300px' } }}
            size="small"
          />
        </Box>

        <Box
          component="form"
          onSubmit={handleCreate}
          sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mb: 8, maxWidth: '600px' }}
        >
          <TextField
            fullWidth
            placeholder="Название новой категории..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            sx={inputStyles}
          />
          <Button
            type="submit"
            variant="contained"
            sx={{
              backgroundColor: '#fcd34d',
              color: '#000000',
              fontWeight: 'bold',
              borderRadius: 0,
              px: 4,
              height: '56px',
              '&:hover': { backgroundColor: '#fbbf24' }
            }}
          >
            ADD
          </Button>
        </Box>

        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
            <CircularProgress sx={{ color: '#fcd34d' }} />
          </Box>
        )}

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
            gap: 4,
            mb: 10
          }}
        >
          {filteredTodos.map((todo) => (
            <Box
              key={todo.id}
              sx={{
                backgroundColor: '#222222',
                border: '1px solid #c5a880',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden'
              }}
            >
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=400&q=80"
                alt="Property"
                sx={{ width: '100%', height: '240px', objectFit: 'cover' }}
              />

              <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', flexGrow: 1, gap: 1.5 }}>
                {editingId === todo.id ? (
                  <Box sx={{ display: 'flex', gap: 1, width: '100%', alignItems: 'center' }}>
                    <TextField
                      fullWidth
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      sx={inputStyles}
                      size="small"
                    />
                    <IconButton onClick={() => handleUpdate(todo.id)} sx={{ color: '#4ade80' }}>
                      <CheckIcon />
                    </IconButton>
                  </Box>
                ) : (
                  <>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', minHeight: '50px' }}>
                      {todo.name || todo.title || 'Commercial property'}
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#888888', mb: 2 }}>
                      In Dubai, the final statistics of all transactions related to real estate for the first quarter...
                    </Typography>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
                      <Typography
                        variant="body2"
                        onClick={() => handleOpenDialog(todo)}
                        sx={{
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          color: '#fcd34d',
                          '&:hover': { textDecoration: 'underline' }
                        }}
                      >
                        Learn more &gt;
                      </Typography>

                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        <IconButton onClick={() => startEdit(todo)} sx={{ color: '#9ca3af', p: 0.5 }}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton onClick={() => handleDelete(todo.id)} sx={{ color: '#f87171', p: 0.5 }}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>
                  </>
                )}
              </Box>
            </Box>
          ))}
        </Box>

        {!loading && filteredTodos.length === 0 && (
          <Typography sx={{ color: '#aaaaaa', textAlign: 'center', mt: 4, mb: 10 }}>
            Список пуст или категории не найдены.
          </Typography>
        )}

      </Box>

      <Dialog open={openDialog} onClose={handleCloseDialog} PaperProps={{ sx: { backgroundColor: '#222222', color: '#ffffff', border: '2px solid #c5a880', borderRadius: 0, p: 2, width: '100%', maxWidth: '500px' } }}>
        <DialogTitle sx={{ fontWeight: 'bold', display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1 }}>
          {selectedTodo?.name || selectedTodo?.title || 'Инфо'}
          <IconButton onClick={handleCloseDialog} sx={{ color: '#ffffff' }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ borderColor: 'rgba(255,255,255,0.1)', p: 2 }}>
          <Typography variant="body1" sx={{ mb: 2, color: '#fcd34d' }}>
            ID Категории: {selectedTodo?.id}
          </Typography>
          <Typography variant="body2" sx={{ color: '#cccccc', lineHeight: 1.6 }}>
            Это детальное описание для выбранной категории <strong>{selectedTodo?.name || selectedTodo?.title}</strong>. Здесь можно разместить расширенную информацию, полученную из связных эндпоинтов вашего API.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 1 }}>
          <Button onClick={handleCloseDialog} sx={{ color: '#fcd34d', fontWeight: 'bold' }}>
            Закрыть
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

const inputStyles = {
  '& .MuiOutlinedInput-root': {
    color: '#ffffff',
    borderRadius: 0,
    backgroundColor: '#262626',
    '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.1)' },
    '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.3)' },
    '&.Mui-focused fieldset': { borderColor: '#fcd34d' }
  },
  '& .MuiInputBase-input::placeholder': { color: '#888888', opacity: 1 }
};

export default Blog1;