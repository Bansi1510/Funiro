import React from "react";
import { FaHandHolding } from "react-icons/fa";
import { SlTrophy } from "react-icons/sl";
import { GrUserManager } from "react-icons/gr";
import { CiCircleCheck } from "react-icons/ci";
const FeatureBoxes = () => {
  const features = [
    {
      icon: <SlTrophy className="w-7 h-7 text-gray-800" />,
      title: "High Quality",
      subtitle: "crafted from top materials",
    },
    {
      icon: <CiCircleCheck className="w-7 h-7 text-gray-800" />,
      title: "warrany Protection",
      subtitle: "Over 2 years",
    },
    {
      icon: <FaHandHolding className="w-7 h-7 text-gray-800" />,
      title: "Free Shopping ",
      subtitle: "Order over 150 $",
    },
    {
      icon: <GrUserManager className="w-7 h-7 text-gray-800" />,
      title: "24/7 Support",
      subtitle: "Dedicated support",
    },
  ];

  return (
    <div className="w-full mt-15 flex justify-between gap-6">
      {features.map((item, i) => (
        <div key={i} className="flex items-center gap-3 p-3 bg-transparent">
          {/* Left Icon */}
          <div>{item.icon}</div>

          {/* Right Content */}
          <div className="flex flex-col leading-tight">
            <p className="text-sm font-semibold text-gray-900">{item.title}</p>
            <p className="text-xs text-gray-500">{item.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeatureBoxes;
