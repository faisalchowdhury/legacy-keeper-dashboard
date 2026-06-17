import { baseApi } from "../../base/baseApi";

const paymentsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPayments: builder.query({
      query: ({ page = 1, limit = 10, status = "", search = "" }) => {
        const params = new URLSearchParams();
        params.append("page", String(page));
        params.append("limit", String(limit));
        if (status) params.append("status", status);
        if (search) params.append("search", search);
        return {
          url: `/api/payments/admin/all?${params.toString()}`,
          method: "GET",
        };
      },
    }),
  }),
});

export const { useGetPaymentsQuery } = paymentsApi;
