import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getByDate } from "../api/apod";

export default function Gallery() {
  const [images, setImages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadImages() {
      const today = new Date();
      const results = [];

      for (let i = 0; i < 12; i++) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const date = d.toISOString().split("T")[0];

        const res = await getByDate(date);
        results.push(res.data);
      }

      setImages(results);
    }

    loadImages();
  }, []);

  return (
    <div className="container">
      <h1 className="title">Gallery</h1>

      <div className="gallery-grid">

        {images.map((img) => (
          <div key={img.date} className="gallery-card" onClick={() => navigate(`/detail/${img.date}`)}>
            <img src={img.url} alt={img.title} className="gallery-img"/>
            <p className="gallery-title">{img.title}</p>
          </div>
        ))}

      </div>
    </div>
  );
}
