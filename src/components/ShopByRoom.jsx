import React from "react";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";

const ShopByRoom = () => {
  const rooms = [
    {
      id: 1,
      name: "Living Room",
      img: img1,
      borderColor: "border-[#F08149]",
      shadowColor: "bg-[#C3B5FD]",
    },
    {
      id: 2,
      name: "Bedroom",
      img: img2,
      borderColor: "border-[#3B82F6]",
      shadowColor: "bg-[#FDE047]",
    },
    {
      id: 3,
      name: "Home Office",
      img: img3,
      borderColor: "border-[#1E293B]",
      shadowColor: "bg-[#99F6E4]",
    },
    {
      id: 4,
      name: "Dining Room",
      img: img4,
      borderColor: "border-[#EF4444]",
      shadowColor: "bg-[#BA4E26]",
    },
  ];

  return (
    <section className="w-full bg-[#FCFBF8] py-20 px-10">
      <h2 className="text-center text-[48px] font-medium text-[#1A1A1A] mb-16">
        Shop by Room
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {rooms.map((room) => (
          <div key={room.id} className="relative group cursor-pointer">
            <div
              className={`absolute inset-0 translate-x-2 translate-y-2 ${room.shadowColor} rounded-sm -z-10`}
            ></div>

            <div
              className={`bg-white border-2 ${room.borderColor} overflow-hidden rounded-sm`}
            >
              <div className="h-[250px] overflow-hidden">
                <img
                  src={room.img}
                  alt={room.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="py-6 text-center">
                <p className="text-[18px] font-medium text-[#1A1A1A]">
                  {room.name}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShopByRoom;
