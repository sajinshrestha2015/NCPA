import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import axios from "axios";
import Config from "react-native-config";
import { axiosPrivate } from "@metlife-one/apiclient";

const fetchNotifications = async () => {
  try {
    const res = await axiosPrivate.get(
      `${Config.API_URL}/notification/v1/notifications`
    );
    if (res.status === 200) {
      return res.data?.data;
    }
  } catch (error) {
    return error;
  }
};

const updateNotifications = async (notificationId) => {
  return axiosPrivate.put(
    `${Config.API_URL}/notification/v1/notifications/${notificationId}`
  );
};

export const useNotifications = () => {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: () => fetchNotifications(),
  });
};

export const useUpdateNotifications = () => {
  const queryClient = useQueryClient();
  return useMutation(updateNotifications, {
    onSuccess: () => queryClient.invalidateQueries("notifications"),
  });
};
