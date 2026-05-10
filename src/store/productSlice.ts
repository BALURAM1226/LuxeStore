import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type SortOption = 'default' | 'price-low' | 'price-high' | 'rating';

interface ProductUIState {
  selectedCategory: string;
  searchQuery: string;
  sortBy: SortOption;
}

const initialState: ProductUIState = {
  selectedCategory: 'all',
  searchQuery: '',
  sortBy: 'default',
};

const productUISlice = createSlice({
  name: 'productUI',
  initialState,
  reducers: {
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSortBy: (state, action: PayloadAction<SortOption>) => {
      state.sortBy = action.payload;
    },
  },
});

export const { setSelectedCategory, setSearchQuery, setSortBy } = productUISlice.actions;
export default productUISlice.reducer;
