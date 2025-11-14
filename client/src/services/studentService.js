import { api } from "./axiosServerApiConfig";

export const studentService = {
  getAllStudents: async () => {
    const response = await api.get("/students/list");
    return response.data;
  },

  createStudent: async (data) => {
    const res = await api.post("/students/add", data);
    return res.data;
  }
};
