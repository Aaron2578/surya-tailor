import React from "react";
import NavBar from "../components/NavBar";
import BG from "../assets/bg.png";
import { BsScissors } from "react-icons/bs";
import { Link } from "react-router-dom";
import About from "../components/About";
import Services from "../components/Services";
import Footer from "../components/Footer";
function Home() {
  return (
    <div>
      <NavBar />
      <div className="w-[90%] h-full md:h-lvh flex mx-auto md:flex md:items-center md:justify-between">
        <div className="w-[100%]">
          <div className="mt-18 md:mt-0">
            <p className="font-['Poppins'] mt-20 md:mt-0 md:text-4xl italic text-amber-500">
              Crafting Confidence, One Stitch at a Time
            </p>
            <h1 className="text-2xl pt-5 md:pt-3 md:text-6xl font-serif">
              Welcome to an
              <div className="flex items-end font-['Pacifico'] pt-1 md:pt-2">
                <span className="text-6xl">Surya </span>
                <span className="text-3xl pl-2"> Tailor</span>
                <span>
                  <BsScissors />
                </span>
              </div>
            </h1>
          </div>
          <div className="w-[90%] mt-20 md:mt-2 block md:flex justify-self-start gap-4">
            <Link to={"/design"}>
              <button className="w-[100%] max-w-sm mx-auto flex justify-center items-center bg-amber-300 text-black font-semibold py-2 px-4 rounded-xl shadow-md hover:bg-amber-400 transition duration-300 ease-in-out mt-7">
                See Designs
              </button>
            </Link>
            <Link to={"/design"}>
              <button className="w-[100%] max-w-sm mx-auto flex justify-center items-center bg-white text-black font-semibold py-2 px-4 rounded-xl shadow-md hover:bg-gray-100 transition duration-300 ease-in-out mt-7 outline">
                Our Works
              </button>
            </Link>
          </div>
        </div>
        <div>
          <img
            src={BG}
            alt="bg-img"
            className="absolute top-0 left-0 w-full h-full object-cover z-[-10] opacity-20"
          />
        </div>
      </div>
      <About />
      <Services />
      <Footer />
    </div>
  );
}

export default Home;
