import api from "./api";
const API_URL = import.meta.env.VITE_ACTIVITY_API;

// สร้างกิจกรรม
const createActivity = async (data) => {
  return await api.post(`${API_URL}/`, data);
};

// ดึงข้อมูลกิจกรรมทั้งหมด (GET ไม่มี body data)
const getAllActivity = async () => {
  return await api.get(`${API_URL}/`);
};

// ดึงข้อมูลกิจกรรมตาม id
const getById = async (id) => {
  return await api.get(`${API_URL}/${id}`);
};
const updateActivity = async (id, data) => {
  return await api.put(`${API_URL}/${id}`, data);
};

const ActivityService = {
  createActivity,
  getAllActivity,
  getById,
  updateActivity,
};

export default ActivityService;
