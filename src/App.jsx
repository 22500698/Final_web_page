import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import api from "./api";
import Header from "./components/Header";
import LoginPage from "./pages/LoginPage";
import StudentPage from "./pages/StudentPage";
import CartPage from "./pages/CartPage";
import MyTimetablePage from "./pages/MyTimetablePage";
import ProfessorPage from "./pages/ProfessorPage";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/user/me")
      .then((res) => setUser(res.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="loading">불러오는 중...</div>;
  }

  const isStudent = user && user.role === "STUDENT";
  const isProfessor = user && user.role === "PROFESSOR";

  let homePage = <LoginPage />;
  if (isStudent) {
    homePage = <Navigate to="/student" />;
  }
  if (isProfessor) {
    homePage = <Navigate to="/prof" />;
  }

  return (
    <>
      {user && <Header user={user} />}
      <main className="container">
        <Routes>
          <Route path="/" element={homePage} />
          <Route path="/student" element={isStudent ? <StudentPage /> : <Navigate to="/" />} />
          <Route path="/student/cart" element={isStudent ? <CartPage /> : <Navigate to="/" />} />
          <Route path="/student/timetable" element={isStudent ? <MyTimetablePage /> : <Navigate to="/" />} />
          <Route path="/prof" element={isProfessor ? <ProfessorPage user={user} /> : <Navigate to="/" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
