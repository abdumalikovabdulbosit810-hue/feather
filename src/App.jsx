import React from "react";
import Header from "./components/Header";
import Showcase from "./components/Showcase";
import ShopByRoom from "./components/ShopByRoom";
import Mission from "./components/Mission";
import Garage from "./components/Garage";
import Garage1 from "./components/Garage1"; 
import Shop from "./components/Shop";


const App = () => {
  return (
    <div>
      <Header />
      <Showcase />
      <ShopByRoom />
      <Mission />
      <Garage />
      <Garage1 /> 
     <Shop /> 
    </div>
  );
};

export default App;
