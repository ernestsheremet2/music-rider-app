import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query';

const BaseQuery = fetchBaseQuery({
  baseUrl: '',
})

export const API = createApi({
  reducerPath: 'API',
  baseQuery: BaseQuery,
  endpoints: () => ({}),
})