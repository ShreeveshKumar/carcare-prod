import api from "lib/axios";

export const getProfile = async () => {
  const res = await api.get("/user/get-home");
  return res.data;
};

export const getStreak = async () => {
  const res = await api.get("/user/getstreak");
  return res.data?.streak ?? 0;
};

export const getSpeakingTime = async () => {
  const res = await api.get("/user/userinfo");
  return res.data?.user?.speakingTime || 0;
};
