import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getByDate } from "../api/apod";
import Lightbox from "../components/Lightbox";

export default function Detail() {
  const { date } = useParams();
  const [data, setData] = useState(null);
  const [showFull, setShowFull] = useState(false);

  useEffect(() => {
    getByDate(date).then((res) => setData(res.data));
  }, [date]);

  if (!data) return <h2 className="container">Loading...</h2>;

  return (
    <div className="container">
      <div className="todays-section">

        <div className="left-panel">
          <h1 className="todays-title">{data.title}</h1>
          <p className="todays-description">{data.explanation}</p>
          <p className="todays-date">Date: {data.date}</p>
        </div>

        <div className="right-panel">
          <img src={data.url} className="todays-image" onClick={() => setShowFull(true)} 
          style={{ cursor: "pointer" }} />
        </div>

      </div>

      <Lightbox url={showFull ? data.hdurl || data.url : null}
        onClose={() => setShowFull(false)}
      />
    </div>
  );
}
