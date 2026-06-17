import { baseApi } from "../../base/baseApi";

const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardStats: builder.query({
      query: (period: string = "daily") => ({
        url: `/api/v1/admin/dashboard-stats?period=${period}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetDashboardStatsQuery } = dashboardApi;
