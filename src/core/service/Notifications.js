import apiClient from "./Service";

export const getUnseenNotifications = async () => {
  const response = await apiClient.get("/v2/notification/alert/mineNoSeen");
  if (!Array.isArray(response.data)) {
    throw new Error("پاسخ اعلان‌ها معتبر نیست");
  }
  return response.data;
};

export const seeNotification = async (id) => {
  const response = await apiClient.patch(
    `/v2/notification/alert/see/${encodeURIComponent(id)}`
  );
  if (response.data?.success === false) {
    throw new Error(response.data.message || "خطا در ثبت مشاهده اعلان");
  }
  return response.data;
};
