import { useEffect, useState } from "react";
import api from "../api";
import Timetable from "../components/Timetable";
import { getErrorMessage } from "../utils";

function MyTimetablePage() {
  const [lectures, setLectures] = useState([]);

  useEffect(() => {
    api
      .get("/api/timetable")
      .then((res) => {
        const cells = res.data.map((item) => ({
          subjectName: item.subjectName,
          classNum: item.classNum,
          times: [{ day: item.day, period: item.period }],
        }));
        setLectures(cells);
      })
      .catch((err) => alert(getErrorMessage(err)));
  }, []);

  return (
    <div>
      <h2 className="page-title">내 시간표</h2>
      <Timetable lectures={lectures} />
    </div>
  );
}

export default MyTimetablePage;
