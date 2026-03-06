import React from "react";

const Header = () => {
  const leftLinks = ["Furniture", "Why Feather", "Feather for Business"];
  const rightLinks = ["Check if We Deliver", "Search", "Account"];

  return (
    <header className="w-full bg-[#FCFBF8] py-6 px-10 flex items-center justify-between border-b border-gray-100 relative">
  
      <nav className="flex gap-8 items-center">
        {leftLinks.map((text, i) => (
          <a
            key={i}
            href="#"
            className="text-[#1A1A1A] text-[15px] font-medium hover:opacity-70 transition-opacity"
          >
            {text}
          </a>
        ))}
      </nav>

  
      <div className="absolute left-1/2 -translate-x-1/2">
        <h1
          className="text-[32px] font-bold tracking-tighter text-[#1A1A1A] lowercase"
          style={{ fontFamily: "sans-serif" }}
        >
          feather
        </h1>
      </div>

     
      <div className="flex gap-8 items-center">
        {rightLinks.map((text, i) => (
          <a
            key={i}
            href="#"
            className="text-[#1A1A1A] text-[15px] font-medium hover:opacity-70 transition-opacity"
          >
            {text}
          </a>
        ))}

        
        <div className="cursor-pointer hover:opacity-70 transition-opacity">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
        </div>
      </div>
    </header>
  );
};

export default Header;
