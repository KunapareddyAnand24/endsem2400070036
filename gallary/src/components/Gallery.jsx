
import React from "react";
import ImageCard from "./ImageCard";

const images = [
  {
    src: "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
    title: "Beautiful Mountains",
  },
  {
    src: "https://images.pexels.com/photos/34950/pexels-photo.jpg",
    title: "Nature Forest",
  },
  {
    src: "https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg",
    title: "Sunset Beach",
  },
];

function Gallery() {
  return (
    <div className="gallery">
      {images.map((image, index) => (
        <ImageCard key={index} src={image.src} title={image.title} />
      ))}
    </div>
  );
}

export default Gallery;