// src/pages/MessageScreen.tsx
import React, { useState } from "react";
import { Avatar, Divider, Input, List } from "antd";
import TopNav from "../components/TopNav";
import { SearchOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
// import ChatWindow from "../components/ChatWindow";
import { conversationalData } from "../types/conversationData";


const MessageScreen: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState("");
    // const [selectedChatId, setSelectedChatId] = useState<number | null>(null);
    const navigate = useNavigate();

    // const isMobile = window.innerWidth < 768;

    const filteredChats = conversationalData.filter((chat) => 
        chat.petName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // const handleChatClick = (id: number) => {
    //   if(isMobile){
    //     navigate(`/chat/${id}`)
    //   }else{
    //     setSelectedChatId(id);
    //   }
    // }

  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      {/* Top Navbar */}
      <TopNav />

      <h1 className="text-2xl px-5 font-bold mt-20">Chats</h1>

        {/* Search Bar */}
        <Input
          placeholder="Search chats..."
          prefix={<SearchOutlined className="text-gray-500" />}
          className="w-full max-w-[400px] md:max-w-[800px] mx-auto my-4 !bg-amber-100 !rounded-full px-4 py-2"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

      <div className={`overflow-y-auto flex-1 py-4 px-10 mt-[10px] mb-[60px] transition-all duration-300`}>
        <List
          itemLayout="horizontal"
          dataSource={filteredChats}
          locale={{ emptyText: "No conversations found" }}
          renderItem={(chat) => (
            <div 
             key={chat.id} 
             className="cursor-pointer" 
             //onClick={() => handleChatClick(chat.id)}
             onClick={() => navigate(`/chat/${chat.id}`)}
            >
            <div className="p-2 cursor-pointer rounded-lg hover:shadow-md hover:scale-[1.02] transition-transform duration-200 ease-in-out hover:bg-[#e1e1c1]">
              <List.Item>
                <List.Item.Meta
                  avatar={<Avatar src={chat.petImage} size={48} />}
                  title={<span className="font-semibold text-lg">{chat.petName}</span>}
                  description={<span className="text-gray-600">{chat.messages[chat.messages.length - 1].text}</span>}
                />
              </List.Item>
            </div>
            <Divider size="small" />
            </div>
          )}
        />

        {/* {!isMobile && selectedChatId && (
          <div className="flex-1 border-l bg-gray-50">
            <ChatWindow key={selectedChatId} />
          </div>
        )} */}
        
      </div>
    </div>
  );
};

export default MessageScreen;
