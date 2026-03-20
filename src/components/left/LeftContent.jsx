const LeftContent = ({ data }) => {
  return (
    <div className="h-full overflow-y-auto p-6 flex flex-col space-y-6">

      {/* 🔥 SUBTITLE */}
      {data.subtitle && (
        <h2 className="text-lg font-semibold text-purple-600 text-center">
          {data.subtitle}
        </h2>
      )}

      {/* 🔥 TEXT */}
      {data.sections?.map((section, index) => {
        if (section.type === "text") {
          return (
            <p key={index} className="text-gray-700 text-center">
              {section.content}
            </p>
          );
        }
        return null;
      })}

      {/* 🔥 IMAGE GRID (3 KOLOM) */}
      {data.images && (
        <div className="grid grid-cols-3 gap-3">
          {data.images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt="img"
              className="w-full h-[90px] object-cover rounded-lg shadow"
            />
          ))}
        </div>
      )}

      {/* 🔥 LIST JADI CARD (2 KOLOM) */}
      {data.sections?.map((section, index) => {
        if (section.type === "list") {
          return (
            <div key={index}>
              <h3 className="font-semibold mb-3 text-gray-800">
                {section.title}
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {section.items.map((item, i) => (
                  <div
                    key={i}
                    className="bg-white shadow-md rounded-lg p-3 text-sm text-gray-700 hover:shadow-lg transition"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          );
        }
        return null;
      })}

      {/* 🔥 BOX (PALING BAWAH) */}
      {data.sections?.map((section, index) => {
        if (section.type === "box") {
          const color =
            section.variant === "green"
              ? "bg-green-100 border-green-500"
              : "bg-blue-100 border-blue-500";

          return (
            <div
              key={index}
              className={`p-4 rounded-lg border-l-4 ${color}`}
            >
              <h3 className="font-semibold mb-2">
                {section.title}
              </h3>
              <p className="text-gray-700 text-sm">
                {section.content}
              </p>
            </div>
          );
        }
        return null;
      })}

    </div>
  );
};

export default LeftContent;