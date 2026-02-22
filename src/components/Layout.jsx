import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="content-area">
        {children}
      </div>
    </div>
  );
};

export default Layout;