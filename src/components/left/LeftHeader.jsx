const LeftHeader = ({ title }) => {
  return (
    <div className="p-1 border-b bg-white">
      <h1 className="text-2xl font-bold text-gray-800">
        {title}
      </h1>
      <p className="text-sm text-gray-500 mt-1">
        Pelajari pola dalam kehidupan sehari-hari
      </p>
    </div>
  );
};

export default LeftHeader;