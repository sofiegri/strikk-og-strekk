import { useState } from "react";
import "./App.css";

function Info({ children }) {
  const [visInfo, setVisInfo] = useState(false);

  return (
    <>
      <button className="info" onClick={() => setVisInfo(!visInfo)}>
        i
      </button>
      {visInfo && (
        <div className="forklaring">
          <h3> Forklaringer </h3>
          {children}
        </div>
      )}
    </>
  );
}
export default Info;
