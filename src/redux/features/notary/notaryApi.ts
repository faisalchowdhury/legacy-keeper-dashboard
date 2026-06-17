import { baseApi } from "../../base/baseApi";

const notaryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNotaries: builder.query({
      query: () => ({
        url: "/api/v1/notary/",
        method: "GET",
      }),
      providesTags: ["Notary"],
    }),
    createNotary: builder.mutation({
      query: (data: FormData) => ({
        url: "/api/v1/notary/create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Notary"],
    }),
    updateNotary: builder.mutation({
      query: ({ id, data }: { id: string; data: FormData }) => ({
        url: `/api/v1/notary/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Notary"],
    }),
    deleteNotary: builder.mutation({
      query: (id: string) => ({
        url: `/api/v1/notary/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Notary"],
    }),
  }),
});

export const {
  useGetNotariesQuery,
  useCreateNotaryMutation,
  useUpdateNotaryMutation,
  useDeleteNotaryMutation,
} = notaryApi;
