const RightContent = ({ data }) => {
  return (
    <div className="space-y-6">

      <h2 className="text-2xl font-bold text-purple-600">
        {data.title}
      </h2>

      {data.sections.map((section, index) => {

        // TEXT BIASA
        if (section.type === "text") {
          return (
            <p key={index} className="text-gray-700">
              {section.content}
            </p>
          );
        }

        // BOX (HIJAU / BIRU)
        if (section.type === "box") {
          const color =
            section.variant === "green"
              ? "bg-green-100 border-green-500"
              : "bg-blue-100 border-blue-500";

          return (
            <div
              key={index}
              className={`p-4 rounded border-l-4 ${color}`}
            >
              <h3 className="font-semibold mb-2">
                {section.title}
              </h3>
              <p>{section.content}</p>
            </div>
          );
        }

        // LIST
        if (section.type === "list") {
          return (
            <div key={index}>
              <h3 className="font-semibold mb-2">
                {section.title}
              </h3>
              <ul className="list-disc ml-5 space-y-1 text-gray-700">
                {section.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          );
        }

        return null;
      })}
    </div>
  );
};

export default RightContent;