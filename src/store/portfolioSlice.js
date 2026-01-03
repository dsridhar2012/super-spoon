import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const initialState = {
  stocks: [],
  status: 'idle',
  error: null
}

export const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    addPortfolioStock: (state, action) => {
      const newStock = {
        ...action.payload,
        id: Date.now(),
        performance: Math.random() * 20 - 10 // Mock performance
      }
      state.stocks.push(newStock)
    },
    removePortfolioStock: (state, action) => {
      state.stocks = state.stocks.filter(stock => stock.id !== action.payload)
    },
    updateStockPerformance: (state, action) => {
      const { id, performance } = action.payload
      const stock = state.stocks.find(s => s.id === id)
      if (stock) stock.performance = performance
    }
  }
})

export const { addPortfolioStock, removePortfolioStock, updateStockPerformance } = portfolioSlice.actions
export default portfolioSlice.reducer
