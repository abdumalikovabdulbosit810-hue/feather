import React from "react";

const Mission = () => {
  const content = [
    {
      id: 1,
      quote: "Keeping Furniture in Homes and out of Landfills.",
      text: "This isn’t just another rental company - We’re elevating the future of furniture by replacing the commitment of ownership with a culture of sharing in a way that’s curated, convenient, and sustainable.",
    },
  ];

  return (
    <section className="w-full py-28 px-20">
      {content.map((item) => (
        <div key={item.id} className="mx-auto text-center">
          <h2 className="text-[40px] md:text-[48px] font-medium text-[#1A1A1A] mb-8 leading-tight">
            “{item.quote}”
          </h2>

          <p className="text-[18px] md:text-[20px] leading-[1.6] text-[#1A1A1A] max-w-3xl mx-auto">
            {item.text}
          </p>
        </div>
      ))}
    </section>
  );
};

export default Mission;
