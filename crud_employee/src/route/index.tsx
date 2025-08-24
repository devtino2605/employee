import { BrowserRouter, Route, Routes } from "react-router-dom";
import EmployeePage from "../employee/page/Employee";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EmployeePage />} />
        {/* Thêm các route khác tại đây */}
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
