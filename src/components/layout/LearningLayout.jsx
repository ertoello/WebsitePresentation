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

  return (
    <div className="h-screen grid grid-cols-2">
      <LeftPanel
        slide={slides[currentSlide]}
        current={currentSlide}
        total={slides.length}
        next={next}
        prev={prev}
      />

      <RightPanel slide={slides[currentSlide]} />
    </div>
  );
};

export default LearningLayout;
