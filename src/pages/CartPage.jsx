import { useEffect, useState } from "react";
import api from "../api";
import { formatTimes, getErrorMessage } from "../utils";

function CartPage() {
  const [list, setList] = useState([]);
  const [totalCredit, setTotalCredit] = useState(0);

  const loadCart = () => {
    api
      .get("/api/register")
      .then((res) => {
        setList(res.data.list || []);
        setTotalCredit(res.data.totalCredit || 0);
      })
      .catch((err) => alert(getErrorMessage(err)));
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleCancel = (registerId) => {
    api
      .delete("/api/register/" + registerId)
      .then(() => {
        alert("수강 철회되었습니다.");
        loadCart();
      })
      .catch((err) => alert(getErrorMessage(err)));
  };

  return (
    <div>
      <h2 className="page-title">내 장바구니</h2>
      <p className="summary">
        신청 과목 {list.length}개 · 총 {totalCredit}학점
      </p>

      <div className="list">
        {list.length === 0 && <p className="empty">아직 신청한 과목이 없습니다.</p>}
        {list.map((item) => (
          <div className="list-item" key={item.id}>
            <div className="item-info">
              <div className="item-title">
                {item.lecture.subjectName}
                <span className="badge">{item.lecture.classNum}분반</span>
              </div>
              <div className="item-detail">
                <span>시간 {formatTimes(item.lecture.times)}</span>
                <span>교수 {item.lecture.profName}</span>
                <span>{item.lecture.credit}학점</span>
              </div>
            </div>
            <button className="btn btn-danger" onClick={() => handleCancel(item.id)}>
              수강 철회
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CartPage;
