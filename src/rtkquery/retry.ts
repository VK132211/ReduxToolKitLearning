// // services/baseQueryWithRetry.ts
// import { retry } from '@reduxjs/toolkit/query';

// export const baseQueryWithRetry = retry(baseQuery, {
//   maxRetries: 3,
//   retryCondition: (error) => {
//     if (!error) return false;

//     // Retry only server/network errors
//     return (
//       typeof error.status === 'number' &&
//       error.status >= 500
//     );
//   },
// });
// // services/baseQueryWithErrorHandling.ts
// import {
//   fetchBaseQuery,
//   FetchBaseQueryError,
// } from '@reduxjs/toolkit/query';

// import type { ApiError } from '../types/apiError';

// export const baseQueryWithErrorHandling = fetchBaseQuery({
//   baseUrl: 'http://localhost:3000',
//   prepareHeaders: (headers) => {
//     headers.set('Content-Type', 'application/json');
//     return headers;
//   },
// });

// export const baseQuery = async (
//   args: any,
//   api: any,
//   extraOptions: any
// ) => {
//   const result = await baseQueryWithErrorHandling(
//     args,
//     api,
//     extraOptions
//   );

//   if (result.error) {
//     const error = result.error as FetchBaseQueryError;

//     const transformedError: ApiError = {
//       status: Number(error.status),
//       message:
//         (error.data as any)?.message ||
//         'Something went wrong. Please try again.',
//       code: (error.data as any)?.errorCode,
//     };

//     return { error: transformedError };
//   }

//   return result;
// };
