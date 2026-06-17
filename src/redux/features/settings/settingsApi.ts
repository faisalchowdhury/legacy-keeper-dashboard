import { baseApi } from "../../base/baseApi";

const settingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPrivacy: builder.query({
      query: () => ({ url: "/api/v1/privacy/", method: "GET" }),
      providesTags: ["Privacy"],
    }),
    updatePrivacy: builder.mutation({
      query: (data: { description: string }) => ({
        url: "/api/v1/privacy/update",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Privacy"],
    }),
    getTerms: builder.query({
      query: () => ({ url: "/api/v1/terms/", method: "GET" }),
      providesTags: ["Terms"],
    }),
    updateTerms: builder.mutation({
      query: (data: { description: string }) => ({
        url: "/api/v1/terms/update",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Terms"],
    }),
    getAbout: builder.query({
      query: () => ({ url: "/api/v1/about/", method: "GET" }),
      providesTags: ["About"],
    }),
    updateAbout: builder.mutation({
      query: (data: { description: string; countriesServed?: number; activeUsers?: string; industryAwards?: number }) => ({
        url: "/api/v1/about/update",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["About"],
    }),
  }),
});

export const {
  useGetPrivacyQuery,
  useUpdatePrivacyMutation,
  useGetTermsQuery,
  useUpdateTermsMutation,
  useGetAboutQuery,
  useUpdateAboutMutation,
} = settingsApi;
