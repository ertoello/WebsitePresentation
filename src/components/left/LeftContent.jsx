import { useState } from "react";
  
const LeftContent = ({ data }) => {
  const [selectedImage, setSelectedImage] = useState(null);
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

      {data.images && (
        <div className="grid grid-cols-3 gap-3">
          {data.images.map((img, i) => (
            <div
              key={i}
              onClick={() => setSelectedImage(img)}
              className="cursor-pointer bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition group"
            >
              {/* IMAGE */}
              <img
                src={img}
                alt="img"
                className="w-full h-[90px] object-cover group-hover:scale-110 transition"
              />

              {/* 🔥 CAPTION PER IMAGE */}
              {data.caption && data.caption[i] && (
                <div className="p-2 text-xs text-gray-700 text-center">
                  {data.caption[i]}
                </div>
              )}
            </div>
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
            <div key={index} className={`p-4 rounded-lg border-l-4 ${color}`}>
              <h3 className="font-semibold mb-2">{section.title}</h3>
              <p className="text-gray-700 text-sm">{section.content}</p>
            </div>
          );
        }
        return null;
      })}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-3xl w-full p-4">
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-2 right-2 text-white text-2xl"
            >
              ✕
            </button>

            {/* IMAGE BESAR */}
            <img
              src={selectedImage}
              alt="preview"
              className="w-full max-h-[80vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default LeftContent;