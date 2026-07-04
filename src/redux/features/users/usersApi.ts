import { baseApi } from "../../base/baseApi";

export interface DeleteAccountResponse {
  success: boolean;
  message: string;
}

const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: ({ page = 1, limit = 10, name = "", email = "", role = "" }) => {
        const params = new URLSearchParams();
        params.append("page", String(page));
        params.append("limit", String(limit));
        if (name) params.append("name", name);
        if (email) params.append("email", email);
        if (role) params.append("role", role);
        return {
          url: `/api/v1/auth/user-list?${params.toString()}`,
          method: "GET",
        };
      },
      providesTags: ["Users"],
    }),
    deleteAccount: builder.mutation<DeleteAccountResponse, string>({
      query: (id) => ({
        url: `/api/v1/auth/account-delete?id=${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Users"],
    }),
  }),
});

export const { useGetUsersQuery, useDeleteAccountMutation } = usersApi;
