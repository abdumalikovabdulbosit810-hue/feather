import React from 'react';
import IMAGE from '../assets/IMAGE.png';
import IMAGE1 from '../assets/IMAGE1.png';  

const InfoSection = ({ data }) => {
  const { title, description, linkText, subText, image, reverse } = data;

  return (
    <div className={`flex flex-col md:flex-row items-center justify-between gap-12 mb-32 ${reverse ? 'md:flex-row-reverse' : ''}`}>
      
      <div className="w-full md:w-1/2 flex flex-col justify-center px-4 md:px-12">
        <div className="max-w-md">
          <h2 className="text-3xl md:text-[40px] font-medium text-gray-900 leading-[1.1] mb-6 tracking-tight">
            {title}
          </h2>
          <p className="text-gray-600 text-lg mb-4 leading-relaxed">
            {description}
          </p>
          {subText && (
            <p className="text-sm text-gray-400 mb-6 italic">{subText}</p>
          )}
          <a 
            href="#" 
            className="text-orange-600 font-semibold border-b-2 border-transparent hover:border-orange-600 transition-all duration-300 w-fit pb-1"
          >
            {linkText}
          </a>
        </div>
      </div>

      <div className="w-full md:w-1/2">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-auto object-cover block"
        />
      </div>
      
    </div>
  );
};

export default function FurniturePage() {
  const sections = [
    {
      id: 1,
      title: "Enjoy a fully furnished space in less than week",
      description: "Feather furniture is available to be delivered and assembled in New York City, Los Angeles and San Francisco.",
      linkText: "Explore Furniture",
      image: IMAGE,
      reverse: false
    },
    {
      id: 2,
      title: "Garage Sale - 40% & Up",
      description: "Our Garage Sale is open! Savings start at 40% on favorite retired pieces. Find dressers, sofas, decor, and more to make the year one to remember.",
      subText: "Terms and conditions apply. View here.",
      linkText: "Shop Now",
      image: IMAGE1,
      reverse: true
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-20 px-8 font-sans antialiased">
      {sections.map((item) => (
        <InfoSection key={item.id} data={item} />
      ))}
    </div>
  );
}