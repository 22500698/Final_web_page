import { useEffect, useState } from "react";
import api from "../api";
import { DAYS, DAY_NAMES, formatTimes, getErrorMessage } from "../utils";

function StudentPage() {
  const [keyword, setKeyword] = useState("");
  const [major, setMajor] = useState("");
  const [day, setDay] = useState("");
  const [lectures, setLectures] = useState([]);

  const loadLectures = () => {
    const params = {};
    if (keyword) params.keyword = keyword;
    if (major) params.major = major;
    if (day) params.day = day;

    api
      .get("/api/lectures", { params: params })
      .then((res) => setLectures(res.data))
      .catch((err) => alert(getErrorMessage(err)));
  };

  useEffect(() => {
    loadLectures();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadLectures();
  };

  const handleRegister = (lectureId) => {
    api
      .post("/api/register", { lectureId: lectureId })
      .then(() => {
        alert("수강신청이 완료되었습니다.");
        loadLectures();
      })
      .catch((err) => alert(getErrorMessage(err)));
  };

  return (
    <div>
      <h2 className="page-title">수강신청</h2>

      <form className="search-box" onSubmit={handleSearch}>
        <input placeholder="과목명 또는 교수명" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
        <input placeholder="학과" value={major} onChange={(e) => setMajor(e.target.value)} />
        <select value={day} onChange={(e) => setDay(e.target.value)}>
          <option value="">전체 요일</option>
          {DAYS.map((d) => (
            <option key={d} value={d}>
              {DAY_NAMES[d]}요일
            </option>
          ))}
        </select>
        <button type="submit" className="btn btn-primary">
          검색
        </button>
      </form>

      <div className="list">
        {lectures.length === 0 && <p className="empty">검색된 과목이 없습니다.</p>}
        {lectures.map((lec) => (
          <div className="list-item" key={lec.id}>
            <div className="item-info">
              <div className="item-title">
                {lec.subjectName}
                <span className="badge">{lec.classNum}분반</span>
              </div>
              <div className="item-detail">
                <span>시간 {formatTimes(lec.times)}</span>
                <span>교수 {lec.profName}</span>
                <span>{lec.credit}학점</span>
                <span className={lec.nowCount >= lec.maxCount ? "full" : ""}>
                  인원 {lec.nowCount}/{lec.maxCount}
                </span>
              </div>
            </div>
            <button className="btn btn-primary" onClick={() => handleRegister(lec.id)}>
              수강신청
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentPage;
