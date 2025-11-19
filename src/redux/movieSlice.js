import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL='http://localhost:4000/movies'

export const fetchMovies=createAsyncThunk('movies/fetchMovies',async()=>{
    const response=await fetch(API_URL)
    const data=await response.json()
    return data
})
export const addMovie = createAsyncThunk('movies/addMovie', async (newMovie) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newMovie),
  });
  const data = await response.json();
  return data;
});
export const updateMovie = createAsyncThunk('movies/updateMovie', async ({ id, updatedData }) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH', 
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedData),
  });
  const data = await response.json();
  return data;
});
export const deleteMovie = createAsyncThunk('movies/deleteMovie', async (id) => {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  return id; 
});

const initialState = {
    movies: [],
    loading: false,
    error: null
}
const movieSlice = createSlice({
    name: "movies",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.movies = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addMovie.fulfilled, (state, action) => {
        state.movies.push(action.payload);
      })
      .addCase(updateMovie.fulfilled, (state, action) => {
        const index = state.movies.findIndex((movie) => movie.id === action.payload.id);
        if (index !== -1) {
          state.movies[index] = action.payload;
        }
      })
      .addCase(deleteMovie.fulfilled, (state, action) => {
        state.movies = state.movies.filter((movie) => movie.id !== action.payload);
      });
  },
});
export default movieSlice.reducer;