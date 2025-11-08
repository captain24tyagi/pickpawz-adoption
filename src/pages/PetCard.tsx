/* eslint-disable @typescript-eslint/no-explicit-any */
// src/pages/PetProfile.tsx
import React, { useState } from "react";
import { Card, Divider, Carousel } from "antd";
import samplePetData from "../types/pet";
import { useSwipeable } from "react-swipeable";
import TopNav from "../components/TopNav";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import getIconByLabel from "../getIconByLabel";
import { SvgIcon } from "@mui/material";
import { Close, Pets, Send} from "@mui/icons-material";

const PetProfile: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);

  const navigate = useNavigate();

  // const handleSwipe = (dir: "left" | "right") => {
  //   setDirection(dir);
  //   setTimeout(() => {
  //     setIndex((prev) =>
  //       dir === "left"
  //         ? (prev + 1) % samplePetData.length
  //         : (prev - 1 + samplePetData.length) % samplePetData.length
  //     );
  //     setDirection(null);
  //   }, 300); // Wait for animation to finish
  // };

  // const swipeHandlers = useSwipeable({
  //   onSwipedLeft: () => handleSwipe("left"),
  //   onSwipedRight: () => handleSwipe("right"),
  //   trackMouse: true,
  // });

  const [pendingIndex, setPendingIndex] = useState<number | null>(null);

  const handleSwipe = (dir: "left" | "right") => {
    setDirection(dir);
    const newIndex =
      dir === "left"
        ? (index + 1) % samplePetData.length
        : (index - 1 + samplePetData.length) % samplePetData.length;

    setPendingIndex(newIndex);
  };

  // Handle transition end to actually update card
  const handleTransitionEnd = () => {
    if (pendingIndex !== null) {
      setIndex(pendingIndex);
      setPendingIndex(null);
    }
    setDirection(null);
  };

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => handleSwipe("left"),
    onSwipedRight: () => handleSwipe("right"),
  });

  const variants = {
    enter: (dir: "left" | "right") => ({
      x: dir === "left" ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: "left" | "right") => ({
      x: dir === "left" ? -300 : 300,
      opacity: 0,
    }),
  };

  const pet = samplePetData[index];

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4">
      <TopNav />
      <div className="w-full mt-15 mb-20 p-4 relative overflow-hidden">
        <div
        {...swipeHandlers}
        className="transition-transform duration-500 ease-in-out will-change-transform"
        style={{
          transform:
            direction === "left"
              ? "translateX(-100%)"
              : direction === "right"
              ? "translateX(100%)"
              : "translateX(0)",
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        <AnimatePresence custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4 }}
            className="flex flex-col lg:flex-row gap-4"
          >
            {/* Image Carousel */}
            <div className="lg:w-1/3 w-full">
              <Card className="shadow-md p-0 overflow-hidden">
                <Carousel autoplay className="rounded-md">
                  {pet.images.map((img: any, idx: any) => (
                    <div key={idx} className="relative">
                      <img
                        src={img}
                        alt={`pet-img-${idx}`}
                        className="w-full h-100 object-cover rounded-md"
                      />
                      <div className="absolute bottom-4 left-4 text-white bg-opacity-50 px-3 py-1 rounded">
                        <p className="text-lg font-bold">
                          {pet.name}, {pet.age}
                        </p>
                        <p className="text-sm">{pet.location}</p>
                      </div>
                    </div>
                  ))}
                </Carousel>
                <div className="flex justify-center gap-6 mt-4">
                  <button onClick={() => handleSwipe("left")} className="w-12 h-12 rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 shadow-md flex items-center justify-center text-xl transition-transform transform hover:scale-110">
                    <SvgIcon component={Close} />
                  </button>
                  <button onClick={() => navigate('/chat')} className="w-12 h-12 rounded-full bg-blue-100 text-blue-500 hover:bg-blue-200 shadow-md flex items-center justify-center text-xl transition-transform transform hover:scale-110">
                    <SvgIcon component={Send} className="transform rotate-[325deg]"/>
                  </button>
                  {/* <button onClick={() => handleSwipe("left")} className="w-12 h-12 rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 shadow-md flex items-center justify-center text-xl">
                    
                  </button> */}
                  <button onClick={() => handleSwipe("right")} className="w-12 h-12 rounded-full bg-red-100 text-red-500 hover:bg-red-200 shadow-md flex items-center justify-center text-xl transition-transform transform hover:scale-110">
                    <SvgIcon component={Pets} />
                  </button>
                </div>
              </Card>
            </div>

            {/* Info Cards */}
            <div className="lg:w-2/3 w-full grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(pet.details).map(([category, items], index) => (
                <Card
                  key={index}
                  title={
                    <span className="font-bold capitalize text-pink-600">
                      {category.replace(/([A-Z])/g, " $1")}
                    </span>
                  }
                  className="shadow-md"
                >
                {items.map((item: any, idx: any) => {
                  const IconComponent = getIconByLabel(item.label);

                  return (
                    <div key={idx}>
                      <p className="mb-1">
                        {IconComponent && (
                          <SvgIcon component={IconComponent} className="text-pink-500 mx-2" />
                        )}
                        <span className="font-semibold">{item.label}:</span>{" "}
                        {item.value}
                      </p>
                      {idx !== items.length - 1 && <Divider size="small" />}
                    </div>
                  )}
                )}
                </Card>
              ))}

              {/* Video Card */}
              {pet.videoUrl && (
                <Card
                  title="Home Video"
                  className="shadow-md col-span-full mb-10"
                >
                  <video controls className="w-full rounded">
                    <source src={pet.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </Card>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
       
      </div>
    </div>
  );
};

export default PetProfile;
