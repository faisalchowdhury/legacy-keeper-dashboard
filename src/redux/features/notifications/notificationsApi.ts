import { baseApi } from "../../base/baseApi";

const notificationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNotifications: builder.query({
      query: () => ({
        url: "/api/v1/notification/",
        method: "GET",
      }),
    }),
  }),
});

export const { useGetNotificationsQuery } = notificationsApi;
