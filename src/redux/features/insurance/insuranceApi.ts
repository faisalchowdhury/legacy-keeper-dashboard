import { baseApi } from "../../base/baseApi";

const insuranceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getInsurances: builder.query({
      query: () => ({
        url: "/api/v1/insurance-list/",
        method: "GET",
      }),
      providesTags: ["Insurance"],
    }),
    createInsurance: builder.mutation({
      query: (data: FormData) => ({
        url: "/api/v1/insurance-list/create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Insurance"],
    }),
    updateInsurance: builder.mutation({
      query: ({ id, data }: { id: string; data: FormData }) => ({
        url: `/api/v1/insurance-list/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Insurance"],
    }),
    deleteInsurance: builder.mutation({
      query: (id: string) => ({
        url: `/api/v1/insurance-list/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Insurance"],
    }),
  }),
});

export const {
  useGetInsurancesQuery,
  useCreateInsuranceMutation,
  useUpdateInsuranceMutation,
  useDeleteInsuranceMutation,
} = insuranceApi;
