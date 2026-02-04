import "./App.css";
import ProtectedRoute from "./protectedRoutes";
import AuthScreen from "./screens/authScreen";
import TodoList from "./screens/dashboardScreen";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthScreen />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/todo" element={<TodoList />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
