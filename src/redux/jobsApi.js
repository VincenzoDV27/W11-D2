import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// RTK QUERY: descrivo gli endpoint e RTK genera da solo
// fetch, isLoading, error, cache e un hook per ogni endpoint.
export const jobsApi = createApi({
  reducerPath: 'jobsApi', // nome della fetta nello store: state.jobsApi
  baseQuery: fetchBaseQuery({ baseUrl: 'https://strive-benchmark.herokuapp.com/api/' }),
  endpoints: (build) => ({
    // Offerte di una singola azienda -> GET /jobs?company=KMTX
    getJobsByCompany: build.query({
      query: (companyName) => `jobs?company=${encodeURIComponent(companyName)}`,
      // l'API risponde con { data: [...] }: teniamo solo l'array
      transformResponse: (response) => response.data,
    }),
  }),
})

// Hook generato in automatico dal nome dell'endpoint:
// getJobsByCompany -> useGetJobsByCompanyQuery
export const { useGetJobsByCompanyQuery } = jobsApi
