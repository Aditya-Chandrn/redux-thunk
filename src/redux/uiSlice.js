import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchTerm: '',
  filterGenre: 'All',
  sortOrder: 'default', 
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setFilterGenre: (state, action) => {
      state.filterGenre = action.payload;
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    },
  },
});

export const { setSearchTerm, setFilterGenre, setSortOrder } = uiSlice.actions;
export default uiSlice.reducer;