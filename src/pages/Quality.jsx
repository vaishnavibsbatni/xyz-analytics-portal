import React, { useEffect } from "react";

const Quality= () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js";
    script.type = "module";
    document.body.appendChild(script);
  }, []);

  return (
    <div style={{ padding: "20px", background: "#F2F2F2" }}>
<div className="card">
      <tableau-viz
        id="tableauViz"
        src="https://public.tableau.com/views/XYZRetailOperationalQualityOverview/XYZRetailOperationalQualityOverview?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link"
        width="100%"
        height="800"
        toolbar="bottom"
      ></tableau-viz>
    </div>
    </div>
  );
};

export default Quality;