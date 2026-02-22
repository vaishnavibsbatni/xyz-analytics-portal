const Home = () => {
  return (
    <div className="content-home">

      {}
      <div className="card hero-card">
        <h1 className="page-title">
          Welcome to XYZ Retail Analytics
        </h1>
        <p className="page-subtitle">
          A unified analytics platform designed to provide leadership
          with clear visibility into Sales Performance and Operational Quality
          across all XYZ outlets in Bangalore.
        </p>
      </div>

      {}
      <div className="navigation-grid">

        <div className="card nav-card">
          <h2>📊 Sales Performance</h2>
          <p>
            Explore revenue trends, outlet comparisons,
            and performance insights across the organization.
          </p>
        </div>

        <div className="card nav-card">
          <h2>🛠 Operational Quality</h2>
          <p>
            Monitor compliance, operational efficiency,
            and overall quality performance metrics.
          </p>
        </div>

      </div>

    </div>
  );
};

export default Home;