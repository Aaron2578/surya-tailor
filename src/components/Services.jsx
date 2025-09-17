import React from "react";
import SERVICES from "../assets/services.jpg";
function Services() {
  return (
    <div className="w-[100%] h-full md:h-lvh mx-auto mt-5 md:mt-10">
      <div className="w-[90%] mx-auto items-center">
        <h1 className="font-bold text-4xl border-b-3 border-b-black inline-block pb-2 my-5 font-[Pacifico]">
          Our Services
        </h1>
        <div className="w-[100%] mx-auto content-wrapper  md:flex md:flex-row justify-between items-center">
          <div className="postermd:h-[80%] md:w-[30%] flex">
            <img
              src={SERVICES}
              alt="about-us-img"
              className="w-full md:w-[100%] rounded-b-full"
            />
          </div>
          <div className="content md:w-[70%] mx-auto">
            <h1 className="text-2xl my-5 text-justify w-full md:w-[80%] mx-auto">
              Surya Tailors{" "}
              <span className="block text-xl text-right font-[Pacifico] md:inline text-red-700">
                - Ladies Only
              </span>
            </h1>
            <p className="leading-loose w-full md:w-[80%] mx-auto text-justify">
              {" "}
              At Surya Tailors, we specialize in elegant, custom-fitted garments
              for women. Whether you're dressing for daily comfort or a special
              occasion, our tailoring is designed to match your style, body, and
              personality.
            </p>
            <div className="w-[100%] md:w-[90%] mx-auto grid grid-cols-2 sm:grid-cols-4 my-5 md:my-10 items-center gap-2">
              <p className="flex justify-center items-center h-40 w-40 bg-amber-400 rounded-full hover:bg-amber-300 shadow-black-700 hover:shadow-xl overflow-hidden text-center">
                Blouse Stitching
              </p>
              <p className="flex justify-center items-center h-40 w-40 bg-amber-400 rounded-full hover:bg-amber-300 shadow-black-700 hover:shadow-xl overflow-hidden text-center">
                Ready-Made Alterations
              </p>
              <p className="flex justify-center items-center h-40 w-40 bg-amber-400 rounded-full hover:bg-amber-300 shadow-black-700 hover:shadow-xl overflow-hidden text-center">
                Western Outfits
              </p>
              <p className="flex justify-center items-center h-40 w-40 bg-amber-400 rounded-full hover:bg-amber-300 shadow-black-700 hover:shadow-xl overflow-hidden text-center">
                Restyling & Repairs
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
