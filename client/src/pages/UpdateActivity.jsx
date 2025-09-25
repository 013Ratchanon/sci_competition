import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import Swal from "sweetalert2";
import ActivityService from "../services/activity.service";

const UpdateActivity = () => {
  const { id } = useParams(); // ดึง ID จาก URL
  const navigate = useNavigate();

  const [activity, setActivity] = useState({
    name: "",
    description: "",
    type: "",
    level: "",
    team_size: 1,
    date: "",
    location: "",
    reg_open: "",
    reg_close: "",
    contact_name: "",
    contact_phone: "",
    contact_email: "",
    status: "draft",
  });

  // โหลดข้อมูลกิจกรรมตาม ID
  useEffect(() => {
    const fetchActivity = async () => {
      try {
        const response = await ActivityService.getById(id);
        if (response.status === 200) {
          setActivity(response.data);
        } else {
          throw new Error("ไม่พบกิจกรรม");
        }
      } catch (err) {
        Swal.fire("เกิดข้อผิดพลาด", err.message, "error");
        navigate("/activities");
      }
    };
    fetchActivity();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setActivity({ ...activity, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await ActivityService.updateActivity(id, activity);
      if (res.status === 200) {
        Swal.fire("สำเร็จ", "อัปเดตกิจกรรมเรียบร้อยแล้ว", "success").then(
          () => {
            navigate("/activities");
          }
        );
      } else {
        Swal.fire("ผิดพลาด", res.data.message || "เกิดข้อผิดพลาด", "error");
      }
    } catch (err) {
      Swal.fire("ผิดพลาด", err.message, "error");
    }
  };

  const inputClass =
    "w-full px-4 py-3 border border-purple-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition";

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center py-12 px-4">
      <div className="bg-black p-8 rounded-lg shadow-lg w-full max-w-3xl">
        <h2 className="text-3xl font-extrabold text-center mb-8 text-purple-400">
          ✏️ แก้ไขกิจกรรม
        </h2>
        <form onSubmit={handleSubmit} className="grid gap-6">
          <div>
            <label className="block mb-2 font-semibold text-purple-300">
              ชื่อกิจกรรม
            </label>
            <input
              type="text"
              name="name"
              value={activity.name}
              onChange={handleChange}
              className={inputClass}
              required
              placeholder="กรอกชื่อกิจกรรม"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-purple-300">
              รายละเอียด
            </label>
            <textarea
              name="description"
              value={activity.description}
              onChange={handleChange}
              className={inputClass + " resize-none"}
              rows={4}
              required
              placeholder="รายละเอียดกิจกรรม"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 font-semibold text-purple-300">
                ประเภท
              </label>
              <input
                type="text"
                name="type"
                value={activity.type}
                onChange={handleChange}
                className={inputClass}
                placeholder="ประเภทกิจกรรม"
              />
            </div>
            <div>
              <label className="block mb-2 font-semibold text-purple-300">
                ระดับ
              </label>
              <input
                type="text"
                name="level"
                value={activity.level}
                onChange={handleChange}
                className={inputClass}
                placeholder="ระดับกิจกรรม"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 font-semibold text-purple-300">
                วันที่จัด
              </label>
              <input
                type="date"
                name="date"
                value={activity.date}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block mb-2 font-semibold text-purple-300">
                ขนาดทีม
              </label>
              <input
                type="number"
                name="team_size"
                value={activity.team_size}
                onChange={handleChange}
                className={inputClass}
                min="1"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-semibold text-purple-300">
              สถานที่
            </label>
            <input
              type="text"
              name="location"
              value={activity.location}
              onChange={handleChange}
              className={inputClass}
              placeholder="สถานที่จัดกิจกรรม"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 font-semibold text-purple-300">
                เปิดรับสมัคร
              </label>
              <input
                type="date"
                name="reg_open"
                value={activity.reg_open}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block mb-2 font-semibold text-purple-300">
                ปิดรับสมัคร
              </label>
              <input
                type="date"
                name="reg_close"
                value={activity.reg_close}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 font-semibold text-purple-300">
                ชื่อผู้ติดต่อ
              </label>
              <input
                type="text"
                name="contact_name"
                value={activity.contact_name}
                onChange={handleChange}
                className={inputClass}
                placeholder="ชื่อผู้ติดต่อ"
              />
            </div>
            <div>
              <label className="block mb-2 font-semibold text-purple-300">
                เบอร์โทร
              </label>
              <input
                type="text"
                name="contact_phone"
                value={activity.contact_phone}
                onChange={handleChange}
                className={inputClass}
                placeholder="เบอร์โทรศัพท์"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-semibold text-purple-300">
              อีเมลผู้ติดต่อ
            </label>
            <input
              type="email"
              name="contact_email"
              value={activity.contact_email}
              onChange={handleChange}
              className={inputClass}
              placeholder="อีเมลผู้ติดต่อ"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-purple-300">
              สถานะ
            </label>
            <select
              name="status"
              value={activity.status}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="draft">ร่าง</option>
              <option value="pending">รอดำเนินการ</option>
              <option value="active">กำลังดำเนินการ</option>
              <option value="closed">ปิดกิจกรรม</option>
            </select>
          </div>

          <button
            type="submit"
            className="mt-6 w-full bg-purple-600 text-white font-semibold py-3 rounded-lg hover:bg-purple-700 transition"
          >
            💾 บันทึกการเปลี่ยนแปลง
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateActivity;
