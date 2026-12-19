import { request } from "@/utils/http";
export const auth = {
  async getCurrentUser() {
    try {
      return await request("auth/me");
    } catch (error) {
      if (error.status === 403) return null;
      throw error;
    }
  },
  login: (data, patient) =>
    request(patient ? "auth/patient-login" : "auth/login", data),
  register: (data) => request("auth/register", data),
  requestPasswordReset: (data) => request("auth/reset", data),
  logout: () => request("auth/logout", {}),
};
