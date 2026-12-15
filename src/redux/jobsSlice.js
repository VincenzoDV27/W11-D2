import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const BASE_URL = 'https://strive-benchmark.herokuapp.com/api/jobs?search='

// ACTION CREATOR ASINCRONO (thunk).
// Fa la fetch e restituisce i dati: createAsyncThunk spedisce DA SOLO
// tre action -> 'jobs/search/pending', 'jobs/search/fulfilled', 'jobs/search/rejected'
export const searchJobs = createAsyncThunk('jobs/search', async (query) => {
  const response = await fetch(BASE_URL + encodeURIComponent(query) + '&limit=20')
  if (!response.ok) throw new Error(`Errore HTTP ${response.status}`) // -> rejected
  const { data } = await response.json() // l'API risponde con { data: [...] }
  return data // -> diventa action.payload in fulfilled
})

// Seconda "fetta" dello store: i risultati della ricerca.
// Nello store finale sarà: state.jobs
const jobsSlice = createSlice({
  name: 'jobs',
  initialState: {
    query: '', // l'ultima parola cercata
    items: [], // i risultati
    isLoading: false,
    error: null,
  },
  // reducers: action che la slice crea lei
  reducers: {
    setQuery: (state, action) => {
      state.query = action.payload
    },
  },
  // extraReducers: action che arrivano da fuori (qui: dal thunk)
  extraReducers: (builder) => {
    builder
      .addCase(searchJobs.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(searchJobs.fulfilled, (state, action) => {
        state.isLoading = false
        state.items = action.payload
      })
      .addCase(searchJobs.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })
  },
})

export const { setQuery } = jobsSlice.actions
export default jobsSlice.reducer
