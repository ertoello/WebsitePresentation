const LeftContent = ({ data }) => {
  return (
    <div className="p-6 flex flex-col items-center">

      <div className="w-64 h-64 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white text-4xl">
        🎨 📊
      </div>

      <h2 className="mt-6 text-lg font-semibold text-purple-600 text-center">
        {data.subtitle}
      </h2>

    </div>
  );
};

export default LeftContent;