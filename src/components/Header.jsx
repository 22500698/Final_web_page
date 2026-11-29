import { NavLink } from "react-router-dom";
import { API_URL, USE_MOCK } from "../api";
import { mockLogout } from "../mock";

function Header({ user }) {
  const isStudent = user.role === "STUDENT";

  const handleLogout = () => {
    if (USE_MOCK) {
      mockLogout();
      window.location.href = "/";
      return;
    }
    window.location.href = API_URL + "/logout";
  };

  return (
    <header className="header">
      <div className="header-inner">
        <span className="logo">모의 수강신청</span>
        <nav className="nav">
          {isStudent && (
            <>
              <NavLink to="/student" end>
                수강신청
              </NavLink>
              <NavLink to="/student/cart">내 장바구니</NavLink>
              <NavLink to="/student/timetable">내 시간표</NavLink>
            </>
          )}
          {!isStudent && <NavLink to="/prof">수강등록</NavLink>}
        </nav>
        <div className="user-box">
          <span>
            {user.name} ({isStudent ? "학생" : "교수"})
          </span>
          <button className="btn btn-light" onClick={handleLogout}>
            로그아웃
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
