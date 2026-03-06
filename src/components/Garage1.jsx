import React from 'react';
import IMAGE2 from '../assets/IMAGE2.png';
import IMAGE3 from '../assets/IMAGE3.png';


const FurnitureSection = () => {
  const sections = [
    {
      id: 1,
      title: "Furniture for business, made simple.",
      desc: "Say goodbye to cost, complexity, and commitment of furniture. Feather makes it easy with affordable rental plans, white glove delivery and best-in-class account service.",
      link: "Visit Feather For Business",
      images:  [
        { src: IMAGE2, label: '' },
      ],
      reverse: false
    },
    {
      id: 2,
      title: "Never assemble furniture again.",
      desc: "We move a lot. There are countless floor plans and roommates (oh, and your evolving tastes) between here and there. With Feather, furnish your space without breaking a sweat or reaching for a screwdriver.",
      link: "How Feather Works",
      images:  [
        { src: IMAGE3, label: '' } 
      ],
      reverse: true
    }
  ];

  return (
    <div className="max-w-6xl mx-auto py-12 px-6 font-sans">
      {sections.map((item) => (
        <div 
          key={item.id} 
          className={`flex flex-col md:flex-row items-center gap-16 mb-24 ${item.reverse ? 'md:flex-row-reverse' : ''}`}
        >
         
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-6 leading-tight">
              {item.title}
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {item.desc}
            </p>
            <a 
              href="#" 
              className="text-[#ff8a65] font-medium border-b border-transparent hover:border-[#ff8a65] transition-all"
            >
              {item.link}
            </a>
          </div>

        
          <div className="w-full md:w-1/2 flex gap-1">
            {item.images.map((img, index) => (
              <div key={index} className="relative flex-1">
                {img.label && (
                  <span className="absolute top-4 left-4 bg-[#99d5c9] px-3 py-1 text-sm font-medium">
                    {img.label}
                  </span>
                )}
                <img 
                  src={img.src} 
                  alt="furniture" 
                  className="w-full h-auto object-cover" 
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FurnitureSection;