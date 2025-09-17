import React from "react";
import ABOUT_US from "../assets/about-us.png";
function About() {
  return (
    <div
      id="design"
      className="w-[100%] h-full  md:h-lvh mx-auto mt-20 md:mt-10 bg-amber-100 md:bg-amber-200 md:rounded-r-full"
    >
      <div className="w-[90%] mx-auto items-center">
        <h1 className="font-bold text-4xl border-b-3 border-b-black inline-block pb-1 mt-5 font-[Pacifico]">
          About us
        </h1>
        <div className="w-[100%] mx-auto content-wrapper flex flex-col-reverse md:flex md:flex-row justify-between items-center">
          <div className="content md:w-[40%]">
            <h1 className="text-2xl my-5 text-justify">
              👗 Surya Tailors{" "}
              <span className="block text-xl text-right font-[Pacifico] md:inline">
                - Tailoring Elegance for Women
              </span>
            </h1>
            <p className="leading-loose w-full md:w-[90%] text-justify">
              {" "}
              At Surya Tailors, we specialize in crafting beautiful,
              custom-fitted garments for women who value style, comfort, and
              quality. From everyday wear to occasion outfits, our tailoring is
              designed to enhance your individuality with precision and grace.
              Located in the heart of Chennai, we bring together traditional
              techniques and modern silhouettes to create clothing that feels as
              good as it looks.
            </p>
          </div>
          <div className="poster md:w-[60%] flex">
            <img src={ABOUT_US} alt="about-us-img" className="w-[90%]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
