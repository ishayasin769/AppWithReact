import React from "react";
import "./Campus.css";

import img1 from "../../assets/ai1.png";
import img2 from "../../assets/ai2.png";
import img3 from "../../assets/ai3.png";
import img4 from "../../assets/ai4.png";


const Campus = () => {
  return (
    <div className="campus">

      <div className="campus-title">
        <h3>Gallery</h3>
        <h2>AI Innovation Workspace</h2>
      </div>

      <div className="campus-gallery">

        <img src={img1} alt="AI workspace" />
        <img src={img2} alt="AI technology" />
        <img src={img3} alt="AI future" />
        <img src={img4} alt="AI assistant" />

      </div>

      <button className="btn dark-btn">See More →</button>

    </div>
  );
};

export default Campus;