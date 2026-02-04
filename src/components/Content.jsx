import { useState } from "react";

export const Content = () => {
  const [likes, setLikes] = useState([0, 0, 0, 0]);

  const handleLike = (index) => {
    const updatedLikes = [...likes];
    updatedLikes[index] += 1;
    setLikes(updatedLikes);
  };

  const images = [
    "https://images.pexels.com/photos/1715184/pexels-photo-1715184.jpeg",
    "https://www.pixelstalk.net/wp-content/uploads/2016/08/Lamborghini-aventador-lp-hd-widescreen-nature-of-car-images.jpg",
    "https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg",
    "https://images.pexels.com/photos/34950/pexels-photo.jpg"
  ];

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Welcome to Content Page</h2>

      {images.map((img, index) => (
        <div key={index} style={{ marginBottom: "30px" }}>
          <img
            src={img}
            height="300"
            width="400"
            alt="post"
          />
          <br />

          <button onClick={() => handleLike(index)}>
            Like 👍 {likes[index]}
          </button>{" "}
          <button>Comment 💬</button>{" "}
          <button>Share 🔄</button>
        </div>
      ))}
    </div>
  );
};
