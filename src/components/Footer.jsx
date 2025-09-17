import React from "react";

function Footer() {
  return (
    <div className="h-fit md:h-20 w-[90%] mx-auto bg-amber-200 rounded-t-4xl md:rounded-t-full block md:flex">
      <div className="w-[90%] mx-auto block text-center md:flex justify-between items-center pt-5">
        <div>&copy;Surya Tailor</div>
        <div>All rights reserved</div>
        <div> Suryatailor@gmail.com | 0987654321</div>
      </div>
    </div>
  );
}

export default Footer;
