import LeftHeader from "../left/LeftHeader";
import LeftContent from "../left/LeftContent";
import SlideNavigation from "../left/SlideNavigation";

const LeftPanel = ({ slide, current, total, next, prev }) => {
  return (
    <div className="flex flex-col h-screen border-r">
      {/* HEADER (FIXED) */}
      <LeftHeader title={slide.title} subtitle={slide.subtitle} />

      {/* CONTENT (SCROLL) */}
      <div className="flex-1 overflow-y-auto bg-gray-50">
        <LeftContent data={slide.left} />
      </div>

      {/* NAVIGATION (FIXED) */}
      <SlideNavigation
        current={current}
        total={total}
        next={next}
        prev={prev}
      />
    </div>
  );
};

export default LeftPanel;