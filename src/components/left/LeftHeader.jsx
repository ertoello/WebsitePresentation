const LeftHeader = ({ title, subtitle }) => {
  return (
    <div className="p-3 border-b bg-white">
      <h1 className="text-2xl font-bold text-gray-800">Mengenal Pola</h1>

      {/* 🔥 SUBTITLE DINAMIS */}
      {subtitle && (
        <p className="text-lg font-semibold text-purple-600 text-center">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default LeftHeader;
