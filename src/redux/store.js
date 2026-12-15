import { configureStore } from '@reduxjs/toolkit'
import favouritesReducer from './favouritesSlice'
import jobsReducer from './jobsSlice'
import { jobsApi } from './jobsApi'

const STORAGE_KEY = 'favourites'

// Legge i preferiti salvati in localStorage (se ci sono).
// try/catch: se il dato salvato è rovinato, si riparte da una lista vuota.
const loadFavourites = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : undefined // undefined = usa l'initialState della slice
  } catch {
    return undefined
  }
}

// Un solo store, tre "fette" (la torta delle slide):
// {
//   favourites: { list: [] },
//   jobs:       { query: '', items: [], isLoading: false, error: null },
//   jobsApi:    { ...cache gestita da RTK Query... }
// }
export const store = configureStore({
  reducer: {
    favourites: favouritesReducer,
    jobs: jobsReducer,
    [jobsApi.reducerPath]: jobsApi.reducer,
  },
  // Il middleware di thunk è già incluso di default (getDefaultMiddleware).
  // Aggiungiamo in coda quello di RTK Query, che gestisce cache e richieste.
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(jobsApi.middleware),
  // Stato iniziale "precaricato": la fetta favourites parte da quello salvato
  preloadedState: {
    favourites: loadFavourites(),
  },
})

// subscribe: questa funzione viene chiamata dopo OGNI dispatch.
// Salviamo solo la fetta dei preferiti (non i risultati di ricerca).
// Il salvataggio sta qui e non nel reducer, perché i reducer devono restare puri.
store.subscribe(() => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState().favourites))
})
