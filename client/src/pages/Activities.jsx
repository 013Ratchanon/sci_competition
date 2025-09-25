import React, { useEffect, useState } from "react";
import ActivityService from "../services/activity.service";
import ActivityCard from "../components/ActivityCard";

const Activities = () => {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await ActivityService.getAllActivity();
        if (response.status === 200) {
          setActivities(response.data);
        }
      } catch (error) {
        console.error("Error fetching activities:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-center mb-6 text-primary">
        รายการกิจกรรมทั้งหมด
      </h1>

      {activities.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-500 mt-10">
          <p>ไม่มีกิจกรรมที่จะแสดงในขณะนี้ 💤</p>
        </div>
      )}
    </div>
  );
};

export default Activities;
