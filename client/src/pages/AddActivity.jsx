import React, { useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import ActivityService from "../services/activity.service";

const AddActivity = () => {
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

  const navigate = useNavigate();

  const resetForm = () => {
    setActivity({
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
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setActivity({ ...activity, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newActivity = await ActivityService.createActivity(activity);
      if (newActivity.status === 201) {
        Swal.fire({
          title: "Add new activity",
          text: "Add new activity successfully",
          icon: "success",
        }).then(() => {
          resetForm();
          navigate("/activities");
        });
      } else {
        Swal.fire({
          title: "Add new activity ",
          text: newActivity.data.message || "เกิดข้อผิดพลาด",
          icon: "error",
          confirmButtonText: "ตกลง",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Add new activity ",
        text: error.message,
        icon: "error",
      });
    }
  };
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #bdbdbd 0%, #616161 100%)",
        padding: "1rem",
      }}
    >
      <div
        style={{
          background: "#222",
          padding: "2.5rem 2rem",
          borderRadius: "1.5rem",
          boxShadow: "0 8px 32px rgba(44,62,80,0.25)",
          width: "100%",
          maxWidth: 500,
          color: "#bdbdbd",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "1.5rem",
            fontWeight: 700,
          }}
        >
          ➕ เพิ่มกิจกรรมใหม่
        </h2>
        <form onSubmit={handleSubmit}>
          {/* ตัวอย่างฟิลด์ชื่อกิจกรรม */}
          <label>ชื่อกิจกรรม</label>
          <input
            type="text"
            name="name"
            value={activity.name}
            onChange={handleChange}
            required
            style={inputStyle}
            placeholder="ชื่อกิจกรรม"
          />

          <label>รายละเอียด</label>
          <textarea
            name="description"
            value={activity.description}
            onChange={handleChange}
            required
            style={{ ...inputStyle, height: "100px" }}
            placeholder="รายละเอียดกิจกรรม"
          />

          <label>ประเภทกิจกรรม</label>
          <input
            type="text"
            name="type"
            value={activity.type}
            onChange={handleChange}
            style={inputStyle}
            placeholder="ประเภทกิจกรรม"
          />

          <label>ระดับ</label>
          <input
            type="text"
            name="level"
            value={activity.level}
            onChange={handleChange}
            style={inputStyle}
            placeholder="ระดับ (เช่น Beginner, Intermediate)"
          />

          <label>ขนาดทีม (จำนวนคน)</label>
          <input
            type="number"
            name="team_size"
            value={activity.team_size}
            onChange={handleChange}
            style={inputStyle}
            placeholder="จำนวนคน"
            min="1"
          />

          <label>วันที่จัดกิจกรรม</label>
          <input
            type="date"
            name="date"
            value={activity.date}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label>สถานที่จัดกิจกรรม</label>
          <input
            type="text"
            name="location"
            value={activity.location}
            onChange={handleChange}
            style={inputStyle}
            placeholder="สถานที่จัดกิจกรรม"
          />

          <label>เปิดรับสมัคร</label>
          <input
            type="date"
            name="reg_open"
            value={activity.reg_open}
            onChange={handleChange}
            style={inputStyle}
          />

          <label>ปิดรับสมัคร</label>
          <input
            type="date"
            name="reg_close"
            value={activity.reg_close}
            onChange={handleChange}
            style={inputStyle}
          />

          <label>ชื่อผู้ติดต่อ</label>
          <input
            type="text"
            name="contact_name"
            value={activity.contact_name}
            onChange={handleChange}
            style={inputStyle}
            placeholder="ชื่อผู้ติดต่อ"
          />

          <label>เบอร์โทรศัพท์ผู้ติดต่อ</label>
          <input
            type="text"
            name="contact_phone"
            value={activity.contact_phone}
            onChange={handleChange}
            style={inputStyle}
            placeholder="เบอร์โทรศัพท์"
          />

          <label>อีเมลผู้ติดต่อ</label>
          <input
            type="email"
            name="contact_email"
            value={activity.contact_email}
            onChange={handleChange}
            style={inputStyle}
            placeholder="อีเมล"
          />

          <label>สถานะ</label>
          <select
            name="status"
            value={activity.status}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="" disabled>
              -- เลือกสถานะ --
            </option>
            <option value="draft">ร่าง (Draft)</option>
            <option value="pending">รอดำเนินการ</option>
            <option value="active">กำลังดำเนินการ</option>
            <option value="closed">ปิดกิจกรรม</option>
          </select>

          <button type="submit" style={buttonStyle}>
            เพิ่มกิจกรรม
          </button>
        </form>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: ".75rem",
  borderRadius: ".5rem",
  border: "1px solid #444",
  fontSize: "1rem",
  background: "#333",
  color: "#fff",
  marginBottom: "1rem",
};

const buttonStyle = {
  width: "100%",
  padding: ".75rem",
  borderRadius: ".5rem",
  background: "#616161",
  color: "#fff",
  fontWeight: 600,
  fontSize: "1.1rem",
  border: "none",
  boxShadow: "0 2px 8px rgba(44,62,80,0.20)",
  cursor: "pointer",
  transition: "background .2s",
};

export default AddActivity;
