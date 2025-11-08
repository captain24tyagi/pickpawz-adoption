import React from 'react';
import { Button } from 'antd';
import { SvgIcon } from "@mui/material";
import { useNavigate } from 'react-router-dom';
import {
  Pets,
  House,
} from "@mui/icons-material";

const Home: React.FC = () => {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-between font-poppins bg-[#eaded2]">

      <div className="flex flex-col items-center justify-center flex-grow px-4">

        <div className="mb-8">
          <img
            src="/src/images/pickpawz.png" 
            alt="PickPawz Logo"
            className="w-74 md:w-64 h-auto mx-auto"
          />
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Button
            type="primary"
            size="large"
            onClick={() => navigate('register')}
            className="!bg-gradient-to-r !from-[#f695a4] !to-[#FF69B4] !text-white 
            hover:!from-[#f695a4] hover:!to-[#FF69B4] !border-none hover:scale-105
              !px-16 !py-8 font-bold !text-xl transition-all duration-300 ease-in-out
              rounded-lg max-w-lg"
          >
            {/* <FontAwesomeIcon icon={faHouse} /> */}
            <SvgIcon component={House} className="text-white-500 w-2xl" />
            Adopt a Pet
          </Button>
          <Button
            type="default"
            size="large"
            className="!bg-gradient-to-r !from-[#7CB9E8] !to-[#4F94CD] !text-white 
            hover:!from-[#7CB9E8] hover:!to-[#4F94CD] !border-none hover:scale-105
              !px-16 !py-8 font-bold !text-xl transition-all duration-300 ease-in-out
              rounded-lg max-w-lg"
              onClick={() => navigate('')}
          >
            {/* <FontAwesomeIcon icon={faPaw} /> */}
            <SvgIcon component={Pets} className="text-white-500 w-2xl mb-1" />
            Pet Owner
          </Button>
        </div>

        <p className="text-center mt-10 text-gray-700 max-w-sm text-base md:text-md px-4">
          Welcome to PickPawz — connecting pets with loving homes.
        </p>
      </div>

      <footer className="text-center text-blue py-4 text-sm">
        © {new Date().getFullYear()} PickPawz. All rights reserved.
      </footer>

    </div>
  );
};

export default Home;
