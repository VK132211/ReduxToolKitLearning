// GET    /counter        → { value: number }
// POST   /counter/inc    → { value: number }
// POST   /counter/add    → { value: number }
// POST   /counter/reset  → { value: number }

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface CounterResponse {
  value: number;
}

export interface AddAmountPayload {
  amount: number;
}
export const counterApi = createApi({
  reducerPath: "counterApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000",
  }),
  tagTypes: ["Counter"],
  endpoints: (builder) => ({
    getCounter: builder.query<CounterResponse, void>({
      query: () => "/counter",
      providesTags: ["Counter"],
    }),
    increment: builder.mutation<CounterResponse, void>({
      query: () => ({
        url: "/counter/inc",
        method: "POST",
      }),
      invalidatesTags: ["Counter"],
    }),
    incrementByAmount: builder.mutation<CounterResponse, AddAmountPayload>({
      query: (body) => ({
        url: "/counter/add",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Counter"],
    }),
    reset: builder.mutation<CounterResponse, void>({
      query: () => ({
        url: "/counter/reset",
        method: "POST",
      }),
      invalidatesTags: ["Counter"],
    }),
  }),
});
export const { useGetCounterQuery, useIncrementMutation, useIncrementByAmountMutation, useResetMutation } = counterApi;
