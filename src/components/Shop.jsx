import React from 'react';
import rom1 from '../assets/rom1.png';
import rom2 from '../assets/rom2.png';
import rom3 from '../assets/rom3.png';
import rom4 from '../assets/rom4.png';

const FurniturePage = () => {
  const sections = [
    {
      id: 1,
      title: "Furniture for business, made simple.",
      desc: "Say goodbye to cost, complexity, and commitment of furniture. Feather makes it easy with affordable rental plans, white glove delivery and best-in-class account service.",
      link: "Visit Feather For Business",
      images: [
        { id: 101, label: "Residential", src: rom1 }, 
        { id: 102, label: "Office", src: rom2 }      
      ],
      reverse: false
    },
    {
      id: 2,
      title: "Never assemble furniture again.",
      desc: "We move a lot. There are countless floor plans and roommates (oh, and your evolving tastes) between here and there. With Feather, furnish your space without breaking a sweat or reaching for a screwdriver.",
      link: "How Feather Works",
      images: [
        { id: 103, label: null, src: rom3 }
      ],
      reverse: true
    }
  ];

  const products = [
    { id: 1, name: "Cooper Dining Table", rent: 15, buy: 359, sale: 314, img: rom1 },
    { id: 2, name: "Croft Media Console", rent: 35, buy: 839, sale: 739, img: rom2 },
    { id: 3, name: "Essex Dining Chair", rent: 18, buy: 429, sale: 379, img: rom3 },
    { id: 4, name: "Ludlow Sofa", rent: 52, buy: 1249, sale: 1099, img: rom4 }  
  ];

  return (
    <div className="w-full bg-white font-sans antialiased">
      
      <div className="max-w-[1200px] mx-auto py-20 px-6">
        {sections.map((item) => (
          <div key={item.id} className={`flex flex-col md:flex-row items-center gap-16 mb-32 ${item.reverse ? 'md:flex-row-reverse' : ''}`}>
            
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-[42px] font-medium text-gray-900 leading-tight mb-6 tracking-tight">
                {item.title}
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed max-w-md">
                {item.desc}
              </p>
              <a href="#" className="text-[#E67E22] font-semibold border-b border-transparent hover:border-[#E67E22] transition-all pb-1 text-[15px]">
                {item.link}
              </a>
            </div>

            <div className="w-full md:w-1/2 flex gap-1">
              {item.images.map((img) => (
                <div key={img.id} className="relative flex-1 group overflow-hidden">
                  {img.label && (
                    <span className="absolute top-4 left-4 bg-[#99d5c9] px-4 py-1.5 text-[13px] font-medium z-10">
                      {img.label}
                    </span>
                  )}
                  <img 
                    src={img.src} 
                    alt="furniture" 
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105" 
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

    
      <div className="bg-[#F9F8F4] py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-4xl text-center mb-16 font-medium text-gray-900">Shop our Bestsellers</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map((p) => (
              <div key={p.id} className="bg-white p-8 flex flex-col items-center text-center group cursor-pointer hover:shadow-sm transition-shadow">
                <div className="h-52 flex items-center justify-center mb-8 overflow-hidden">
                  <img 
                    src={p.img} 
                    alt={p.name} 
                    className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-110" 
                  />
                </div>
                <h3 className="text-[17px] font-medium mb-3 text-gray-900">{p.name}</h3>
                <p className="text-gray-600 text-[15px] mb-1">
                  rent for <span className="text-[#E67E22] font-semibold">${p.rent}</span>/mo
                </p>
                <p className="text-gray-400 text-[14px]">
                  or buy for <span className="line-through">${p.buy}</span>
                </p>
                <p className="font-semibold text-gray-900 text-lg">${p.sale}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="#" className="text-[#E67E22] font-semibold border-b border-transparent hover:border-[#E67E22] transition-all pb-1">
              Shop All Furniture
            </a>
          </div>
        </div>
      </div>

    </div>
  );
};

export default FurniturePage;