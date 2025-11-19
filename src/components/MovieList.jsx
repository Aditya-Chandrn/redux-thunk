import React, { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteMovie, updateMovie } from '../redux/movieSlice';

const MovieList = () => {
  const dispatch = useDispatch();
  
  const { movies, loading, error } = useSelector((state) => state.movies);
  
  const { searchTerm, filterGenre, sortOrder } = useSelector((state) => state.ui);

  const [editingId, setEditingId] = useState(null);
  const [updatedData, setUpdatedData] = useState({ title: '', genre: '', rating: '' });

  
  const processedMovies = useMemo(() => {
    let filteredMovies = movies;

    
    if (filterGenre !== 'All') {
      filteredMovies = filteredMovies.filter((movie) => movie.genre === filterGenre);
    }

    
    if (searchTerm) {
      filteredMovies = filteredMovies.filter((movie) =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    
    const sortedMovies = [...filteredMovies];
    if (sortOrder === 'asc') {
      sortedMovies.sort((a, b) => a.rating - b.rating);
    } else if (sortOrder === 'desc') {
      sortedMovies.sort((a, b) => b.rating - a.rating);
    }
   

    return sortedMovies;
  }, [movies, searchTerm, filterGenre, sortOrder]); // Dependencies array

  const handleEdit = (movie) => {
    setEditingId(movie.id);
    setUpdatedData({ title: movie.title, genre: movie.genre, rating: movie.rating });
  };

  const handleUpdate = (id) => {
    dispatch(updateMovie({ id, updatedData: { ...updatedData, rating: parseFloat(updatedData.rating) } }));
    setEditingId(null);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="movie-list">
      {processedMovies.map((movie) => (
        <div key={movie.id} className="movie-item">
          {editingId === movie.id ? (
            <div>
              <input type="text" value={updatedData.title} onChange={(e) => setUpdatedData({ ...updatedData, title: e.target.value })} />
              <input type="text" value={updatedData.genre} onChange={(e) => setUpdatedData({ ...updatedData, genre: e.target.value })} />
              <input type="number" value={updatedData.rating} onChange={(e) => setUpdatedData({ ...updatedData, rating: e.target.value })} />
              <button onClick={() => handleUpdate(movie.id)}>Save</button>
              <button onClick={() => setEditingId(null)}>Cancel</button>
            </div>
          ) : (
            <div>
              <h3>{movie.title}</h3>
              <p>Genre: {movie.genre}</p>
              <p>Rating: {movie.rating}</p>
              <button onClick={() => handleEdit(movie)}>Edit</button>
              <button onClick={() => dispatch(deleteMovie(movie.id))}>Delete</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default MovieList;