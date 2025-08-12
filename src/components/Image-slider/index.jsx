import { useEffect, useState } from "react";
import { MdNavigateNext, MdNavigateBefore } from "react-icons/md";

const ImageSlider = ({ url, limit, page = 1 }) => {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!url) return;
    const fetchData = async () => {
      try {
        const response = await fetch(`${url}?page=${page}&limit=${limit}`);
        const data = await response.json();
        setImages(data);
        // console.log(data);
      } catch (err) {
        console.log(err.message);
      }
    };
    fetchData();
  }, [url, page, limit]);

  const handleNextImage = (index) => {
    if (index < limit - 1) setCurrentIndex(index + 1);
    else setCurrentIndex(0);
  };

  const handleBeforeImage = (index) => {
    if (index > 0) setCurrentIndex(index - 1);
    else setCurrentIndex(limit - 1);
  };

  return (
    <div className="mx-auto w-[600px] h-[450px] relative mt-10">
      {images && images.length > 0 ? (
        images.map((image, index) => (
          <img
            key={image.id}
            src={image.download_url}
            alt={image.author}
            className="object-cover h-full rounded-2xl shadow-2xl"
            style={{
              display: currentIndex === index ? "block" : "none",
            }}
          />
        ))
      ) : (
        <p>Loading...</p>
      )}
      <button
        onClick={() => handleNextImage(currentIndex)}
        className="absolute bg-white p-1 rounded-full text-4xl right-0 m-2 top-1/2 drop-shadow-2xl cursor-pointer "
      >
        <MdNavigateNext />
      </button>
      <button
        onClick={() => handleBeforeImage(currentIndex)}
        className="absolute bg-white p-1 rounded-full text-4xl left-0 m-2 top-1/2 drop-shadow-2xl cursor-pointer"
      >
        <MdNavigateBefore />
      </button>
      <div className="absolute bottom-0 mx-auto w-full">
        {images && images.length > 0
          ? images.map((_, index) => (
              <button
                key={index}
                className=" h-[15px] w-[15px] rounded-full m-1 cursor-pointer"
                onClick={() => setCurrentIndex(index)}
                style={{
                  backgroundColor: currentIndex === index ? "white" : "gray",
                }}
              ></button>
            ))
          : null}
      </div>
    </div>
  );
};

export default ImageSlider;
