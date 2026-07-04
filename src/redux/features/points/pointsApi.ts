import { baseApi } from "../../base/baseApi";

export interface AssignPointsRequest {
  userId: string;
  points: number;
  reason: string;
}

export interface AssignPointsResponse {
  success: boolean;
  message: string;
  data: {
    user: {
      _id: string;
      name: string;
      email: string;
    };
    previousPoints: number;
    assignedPoints: number;
    totalPoints: number;
    reason: string;
  };
}

export interface UserWithPoints {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role?: string;
  availablePoints: number;
  isDeleted?: boolean;
}

export interface UsersWithPointsResponse {
  success: boolean;
  message: string;
  data: UserWithPoints[];
  pagination?: {
    page: number;
    limit: number;
    totalData: number;
    totalPage: number;
  };
}

export interface GetUsersWithPointsParams {
  page?: number;
  limit?: number;
  name?: string;
  email?: string;
}

const pointsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsersWithPoints: builder.query<UsersWithPointsResponse, GetUsersWithPointsParams>({
      query: ({ page = 1, limit = 10, name = "", email = "" }) => {
        const params = new URLSearchParams();
        params.append("page", String(page));
        params.append("limit", String(limit));
        if (name) params.append("name", name);
        if (email) params.append("email", email);
        return {
          url: `/api/v1/points/admin/users-with-points?${params.toString()}`,
          method: "GET",
        };
      },
      providesTags: ["Points"],
    }),
    adminAssignPoints: builder.mutation<AssignPointsResponse, AssignPointsRequest>({
      query: (body) => ({
        url: "/api/v1/points/admin/assign",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Points"],
    }),
  }),
});

export const { useGetUsersWithPointsQuery, useAdminAssignPointsMutation } = pointsApi;
