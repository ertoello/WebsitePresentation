import { useState } from "react";
import { slides } from "../../data/slides";
import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";

const LearningLayout = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const next = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const prev = () => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  };

  // 🔥 HITUNG PROGRESS
  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <div className="h-screen w-full flex flex-col">

      {/* 🔥 PROGRESS BAR ATAS */}
      <div className="w-full h-2 bg-gray-200">
        <div
          className="h-full bg-blue-400 transition-all duration-500 ease-in-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* 🔥 CONTENT */}
      <div className="flex flex-1 overflow-hidden">

        <div className="flex-1 h-full">
          <LeftPanel
            slide={slides[currentSlide]}
            current={currentSlide}
            total={slides.length}
            next={next}
            prev={prev}
          />
        </div>

        <div className="flex-1 h-full">
          <RightPanel slide={slides[currentSlide]} />
        </div>

      </div>
    </div>
  );
};

export default LearningLayout;