import { baseApi } from "../../base/baseApi";

const rewardConfigApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRewardConfigs: builder.query({
      query: () => ({
        url: "/api/v1/reward-config/",
        method: "GET",
      }),
      providesTags: ["RewardConfig"],
    }),
    updateRewardConfig: builder.mutation({
      query: ({ id, data }: { id: string; data: { pointsReward?: number; status?: string } }) => ({
        url: `/api/v1/reward-config/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["RewardConfig"],
    }),
  }),
});

export const { useGetRewardConfigsQuery, useUpdateRewardConfigMutation } = rewardConfigApi;
