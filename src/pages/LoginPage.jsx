import { API_URL, USE_MOCK } from "../api";
import { mockLogin, mockReset } from "../mock";

function LoginPage() {
  const loginUrl = API_URL + "/oauth2/authorization/google";

  const handleLogin = (role) => {
    if (USE_MOCK) {
      mockLogin(role);
      window.location.href = "/";
      return;
    }
    window.location.href = loginUrl;
  };

  const handleReset = () => {
    mockReset();
    alert("테스트 데이터를 처음 상태로 되돌렸습니다.");
  };

  return (
    <div className="login-page">
      <h1>모의 수강신청 사이트</h1>
      <p className="sub">실제 수강신청 전에 미리 연습해 보세요</p>

      <div className="login-cards">
        <div className="login-card">
          <h2>학생 로그인</h2>
          <p>과목 검색, 수강신청, 내 장바구니</p>
          <button className="btn btn-primary" onClick={() => handleLogin("STUDENT")}>
            Google로 로그인
          </button>
        </div>
        <div className="login-card">
          <h2>교수 로그인</h2>
          <p>과목 등록, 교수용 시간표</p>
          <button className="btn btn-primary" onClick={() => handleLogin("PROFESSOR")}>
            Google로 로그인
          </button>
        </div>
      </div>

      <p className="hint">등록된 이메일로 로그인하면 학생·교수 화면으로 자동 이동합니다.</p>

      {USE_MOCK && (
        <div className="mock-box">
          테스트 모드: 서버 없이 가짜 데이터로 동작합니다.
          <button className="btn btn-light" onClick={handleReset}>
            테스트 데이터 초기화
          </button>
        </div>
      )}
    </div>
  );
}

export default LoginPage;
