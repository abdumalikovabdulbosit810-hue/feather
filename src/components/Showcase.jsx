import React from "react";
import room from "../assets/room.jpg";

const Showcase = () => {
  const content = [
    {
      id: 1,
      title: "Curated and Convenient",
      desc: "We've built our offerings on the principle that everyone deserves high-quality design without the high cost. We offer elevated rental inventory, to transform your space. Reuse and recycle - we make the decision as light as a 'feather'",
      btn: "Get Started",
      img: room,
    },
  ];

  return (
    <section className="w-full bg-[#FCFBF8]">
      {content.map((item) => (
        <div
          key={item.id}
          className="flex flex-col md:flex-row items-center px-10 md:px-24 py-20 gap-16"
        >
          <div className="flex-1">
            <h1 className="text-[64px] leading-[1.1] font-medium text-[#1A1A1A] mb-6">
              {item.title}
            </h1>
            <p className="text-[18px] leading-[1.6] text-[#4A4A4A] mb-10 max-w-lg">
              {item.desc}
            </p>
            <button className="bg-[#E97132] text-white px-10 py-4 rounded-full text-[16px] font-medium hover:bg-[#d15f2a] transition-all">
              {item.btn}
            </button>
          </div>

          <div className="flex-1 w-full">
            <img
              src={item.img}
              alt="Interior"
              className="w-full h-[500px] object-cover rounded-sm shadow-sm"
            />
          </div>
        </div>
      ))}
    </section>
  );
};

export default Showcase;
