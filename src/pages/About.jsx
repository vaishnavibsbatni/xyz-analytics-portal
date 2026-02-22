const About = () => {
  return (
    <div className="content-home">

      {}
      <div className="card hero-card">
        <h1 className="page-title">
          About This Project
        </h1>
        <p className="page-subtitle">
          This analytics portal integrates Tableau dashboards with a
          custom-built React front-end to deliver a unified,
          interactive reporting experience aligned with XYZ’s brand.
        </p>
      </div>

      {}
      <div className="about-grid">

        <div className="card about-card">
          <h3>📊 Data Sources</h3>
          <ul>
            <li>xyz_Sales – Outlet-level sales metrics</li>
            <li>xyz_Quality – Operational & compliance metrics</li>
          </ul>
        </div>

        <div className="card about-card">
          <h3>⚙️ Assumptions & Modeling</h3>
          <ul>
            <li>Data assumed clean and analysis-ready</li>
            <li>KPIs derived using calculated fields</li>
            <li>Relationships used for multi-source analysis</li>
          </ul>
        </div>

        <div className="card about-card">
          <h3>🛠 Technology Stack</h3>
          <ul>
            <li>React (Front-End)</li>
            <li>Tableau Public (Analytics)</li>
            <li>Tableau Embedding API v3</li>
          </ul>
        </div>

      </div>

    </div>
  );
};

export default About;