import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addMovie } from '../redux/movieSlice';

const AddMovieForm = () => {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [rating, setRating] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && genre && rating) {
      dispatch(addMovie({ title, genre, rating: parseFloat(rating) }));
      setTitle('');
      setGenre('');
      setRating('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add New Movie</h3>
      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
      <input type="text" value={genre} onChange={(e) => setGenre(e.target.value)} placeholder="Genre" required />
      <input type="number" value={rating} onChange={(e) => setRating(e.target.value)} placeholder="Rating" step="0.1" min="0" max="10" required />
      <button type="submit">Add Movie</button>
    </form>
  );
};

export default AddMovieForm;