import React, { useState } from 'react';
import { Layout, Drawer, Avatar, Button } from 'antd';
import {
  MenuOutlined,
  HomeOutlined,
  UserOutlined,
  MessageOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Header } = Layout;

const TopNav: React.FC = () => {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = () => {
    // TODO: clear auth, tokens, etc.
    navigate('/register');
  };
  
  return (
    <>
     
      <Header className="fixed top-0 left-0 right-0 z-50 !bg-pink-300 shadow-sm h-16 flex items-center">
       
        <div className="flex w-full items-center justify-between md:hidden">
   
          <Button
            type="text"
            icon={<MenuOutlined />}
            className="!text-xl"
            onClick={() => setDrawerOpen(true)}
          />

          <img
            src="/src/images/pickpawz.png"
            alt="PickPawz"
            className="h-14 w-auto rounded-4xl"
          />

          <Avatar
            size={32}
            icon={<UserOutlined />}
            className="cursor-pointer"
            // onClick={() => navigate('/adopter/profile')}
          />

        </div>

       
        <div className="hidden md:flex w-full items-center justify-between">
        
          <div className="flex items-center gap-2">
            <img
              src="/src/images/pickpawz.png"
              alt="PickPawz"
              className="h-15 w-auto rounded-4xl"
              onClick={() => navigate('/home')}
            />
          </div>

          <div className="flex items-center gap-14">
            <button
              className="text-gray-700 hover:text-black font-medium cursor-pointer"
              onClick={() => navigate('/home')}
            >
              Home
            </button>
            <button
              className="text-gray-700 hover:text-black font-medium cursor-pointer"
              onClick={() => navigate('/chat')}
            >
              Chat
            </button>
            <button
              className="text-gray-700 hover:text-black font-medium cursor-pointer"
              onClick={() => navigate('/adopter-profile')}
            >
              Profile
            </button>
            <button
              className="text-gray-700 hover:text-black font-medium cursor-pointer"
              onClick={() => navigate('/documents')}
            >
              Docs
            </button>

            <Avatar
              size={36}
              icon={<UserOutlined />}
              className="cursor-pointer"
              onClick={() => navigate('/adopter-profile')}
            />
          </div>
        </div>
      </Header>

      {/* Drawer only for MOBILE */}
      <Drawer
        placement="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Menu"
        width="60%"
      >
        <Button
          danger
          block
          onClick={handleLogout}
          className="font-semibold"
        >
          Logout
        </Button>
      </Drawer>

      {/* Sticky Bottom Bar ONLY on mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white shadow-inner border-t flex items-center justify-around h-16 md:hidden">
        <button
          className="flex flex-col items-center text-gray-600 hover:text-black"
          onClick={() => navigate('/home')}
        >
          <HomeOutlined className="text-xl" />
          <span className="text-xs">Home</span>
        </button>

        <button
          className="flex flex-col items-center text-gray-600 hover:text-black"
          onClick={() => navigate('/adopter-profile')}
        >
          <UserOutlined className="text-xl" />
          <span className="text-xs">Profile</span>
        </button>

        <button
          className="flex flex-col items-center text-gray-600 hover:text-black"
          onClick={() => navigate('/chat')}
        >
          <MessageOutlined className="text-xl" />
          <span className="text-xs">Chat</span>
        </button>

        <button
          className="flex flex-col items-center text-gray-600 hover:text-black"
          onClick={() => navigate('/documents')}
        >
          <FileTextOutlined className="text-xl" />
          <span className="text-xs">Docs</span>
        </button>
      </div>
    </>
  );
};

export default TopNav;
