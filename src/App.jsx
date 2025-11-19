import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovies } from './redux/movieSlice';
import { setSearchTerm, setFilterGenre, setSortOrder } from './redux/uiSlice';
import MovieList from './components/MovieList';
import AddMovieForm from './components/AddMovieForm';
import './App.css';

function App() {
  const dispatch = useDispatch();
  
  const movies = useSelector((state) => state.movies.movies);
  const genres = ['All', ...new Set(movies.map(movie => movie.genre))];

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  return (
    <div className="App">
      <h1>Movie Explorer</h1>
      <AddMovieForm />
      <div className="filter-controls">
        <input
          type="text"
          placeholder="Search by title..."
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
        />
        <select onChange={(e) => dispatch(setFilterGenre(e.target.value))}>
          {genres.map(genre => <option key={genre} value={genre}>{genre}</option>)}
        </select>
        <div>
          <span>Sort by Rating:</span>
          <button onClick={() => dispatch(setSortOrder('asc'))}>Ascending</button>
          <button onClick={() => dispatch(setSortOrder('desc'))}>Descending</button>
          <button onClick={() => dispatch(setSortOrder('default'))}>Default</button>
        </div>
      </div>

      <MovieList />
    </div>
  );
}

export default App;