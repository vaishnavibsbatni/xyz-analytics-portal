import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";
import Home from "../pages/Home";
import Sales from "../pages/Sales";
import Quality from "../pages/Quality";
import About from "../pages/About";

const AppRoutes = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/quality" element={<Quality />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Layout>
  );
};

export default AppRoutes;