import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://api.pokemontcg.io/v2/' }),
  endpoints: (builder) => ({
    getCards: builder.query({
      query: (params) => ({
        url: 'cards',
        params: {
          ...params,
          pageSize: params.pageSize || 20,
        },
      }),
    }),
    getCardById: builder.query({
      query: (id) => `cards/${id}`,
    }),
  }),
});

export const { useGetCardsQuery, useGetCardByIdQuery } = pokemonApi;