import { baseApi } from "../../base/baseApi";

export type ConvertRequestStatus = "pending" | "approved" | "rejected";

export interface ConvertRequestUser {
  _id: string;
  name: string;
  phone: string;
  email: string;
  role: string;
}

export interface ConvertRequest {
  _id: string;
  userId: ConvertRequestUser | null;
  email: string;
  solana_wallet_address: string;
  amount: number;
  status: ConvertRequestStatus;
  createdAt: string;
  updatedAt: string;
  __v?: number;
}

export interface ConvertRequestsPagination {
  totalPage: number;
  currentPage: number;
  prevPage: number | null;
  nextPage: number | null;
  totalData: number;
}

export interface ConvertRequestsListResponse {
  success: boolean;
  status: number;
  message: string;
  data: {
    requests: ConvertRequest[];
    pagination: ConvertRequestsPagination;
  };
}

export interface ConvertRequestDetailResponse {
  success: boolean;
  status: number;
  message: string;
  data: ConvertRequest;
}

export interface GetConvertRequestsParams {
  page?: number;
  limit?: number;
  status?: string;
}

export interface UpdateConvertRequestStatusPayload {
  id: string;
  status: ConvertRequestStatus;
}

const convertPointsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getConvertRequests: builder.query<ConvertRequestsListResponse, GetConvertRequestsParams>({
      query: ({ page = 1, limit = 10, status = "" }) => {
        const params = new URLSearchParams();
        params.append("page", String(page));
        params.append("limit", String(limit));
        if (status) params.append("status", status);
        return {
          url: `/api/v1/convert-points/admin/requests?${params.toString()}`,
          method: "GET",
        };
      },
      providesTags: ["ConvertPoints"],
    }),
    getConvertRequestById: builder.query<ConvertRequestDetailResponse, string>({
      query: (id) => ({
        url: `/api/v1/convert-points/admin/requests/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "ConvertPoints", id }],
    }),
    updateConvertRequestStatus: builder.mutation<
      ConvertRequestDetailResponse,
      UpdateConvertRequestStatusPayload
    >({
      query: ({ id, status }) => ({
        url: `/api/v1/convert-points/admin/requests/${id}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["ConvertPoints"],
    }),
  }),
});

export const {
  useGetConvertRequestsQuery,
  useGetConvertRequestByIdQuery,
  useUpdateConvertRequestStatusMutation,
} = convertPointsApi;
