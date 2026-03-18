const SlideNavigation = ({ current, total, next, prev }) => {
  return (
    <div className="p-4 border-t flex justify-between items-center bg-white">

      <button
        onClick={prev}
        disabled={current === 0}
        className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
      >
        ← Sebelumnya
      </button>

      <span className="text-gray-600">
        {current + 1} / {total}
      </span>

      <button
        onClick={next}
        disabled={current === total - 1}
        className="px-4 py-2 bg-purple-500 text-white rounded disabled:opacity-50"
      >
        Selanjutnya →
      </button>

    </div>
  );
};

export default SlideNavigation;