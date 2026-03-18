import RightContent from "../right/RightContent";

const RightPanel = ({ slide }) => {
  return (
    <div className="h-screen overflow-y-auto p-6 bg-white">
      <RightContent data={slide.right} />

      {/* spacer biar bisa scroll */}
      <div className="h-[300px]" />
    </div>
  );
};

export default RightPanel;