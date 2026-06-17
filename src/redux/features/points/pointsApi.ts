import { baseApi } from "../../base/baseApi";

const pointsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    adminAssignPoints: builder.mutation({
      query: (data: { userId: string; amount: number; reason: string }) => ({
        url: "/api/v1/points/admin-assign",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useAdminAssignPointsMutation } = pointsApi;
