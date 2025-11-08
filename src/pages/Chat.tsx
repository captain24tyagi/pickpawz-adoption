import React, { useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Menu, Dropdown } from "antd";
import classNames from "classnames";
import SvgIcon from "@mui/material/SvgIcon";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import ImageIcon from "@mui/icons-material/Image";
import SendIcon from "@mui/icons-material/Send";
import { conversationalData } from "../types/conversationData";
import { Block, InfoOutline, ReportGmailerrorred } from "@mui/icons-material";
import type { Message } from "../types/conversationData";

const Chat: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const chatId = Number(id);
  const chat = conversationalData.find((c) => c.id === chatId);

  const [messages, setMessages] = useState<Message[]>(chat ? chat.messages : []);
  const [input, setInput] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  if (!chat) {
    return <div className="p-4">Chat not found</div>;
  }

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg = {
      id: messages.length + 1,
      text: input,
      sender: "me" as const,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, type: "file" | "image") => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const newMsg = {
        id: messages.length + 1,
        sender: "me" as const,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        text: type === "file" ? file.name : "",
        fileUrl: URL.createObjectURL(file),
        fileType: file.type,
      };
      setMessages((prev) => [...prev, newMsg]);
    });

    event.target.value = "";
  };

  const menu = (
    <Menu>
      <Menu.Item key="1"><span className="mr-3"><SvgIcon component={Block} fontSize="small"/></span>Block</Menu.Item>
      <Menu.Item key="2"><span className="mr-3"><SvgIcon component={InfoOutline} fontSize="small"/></span>Info</Menu.Item>
      <Menu.Item key="2"><span className="mr-3"><SvgIcon component={ReportGmailerrorred} fontSize="small"/></span>Report</Menu.Item>
    </Menu>
  );

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-white shadow-md fixed top-0 w-full z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)}>
            <SvgIcon component={ArrowBackIcon} fontSize="medium" />
          </button>
          <img src={chat.petImage} alt={chat.petName} className="w-10 h-10 rounded-full object-cover" />
          <span className="font-semibold text-gray-800">{chat.petName}</span>
        </div>
        <Dropdown overlay={menu} trigger={["click"]} placement="bottomRight">
          <SvgIcon component={MoreVertIcon} fontSize="medium" className="cursor-pointer" />
        </Dropdown>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 pt-16 pb-20 bg-[#eaded2]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={classNames("mb-3 flex", {
              "justify-end": msg.sender === "me",
              "justify-start": msg.sender === "them",
            })}
          >
            <div
              className={classNames("max-w-xs px-4 py-2 rounded-lg text-sm shadow", {
                "bg-blue-500 text-white rounded-br-none": msg.sender === "me",
                "bg-gray-200 text-gray-800 rounded-bl-none": msg.sender === "them",
              })}
            >
              {/* {msg.text} */}
              {msg.fileUrl ? (
                msg.fileType?.startsWith("image/") ? (
                  <img
                    src={msg.fileUrl}
                    alt="Uploaded"
                    className="max-w-[200px] rounded-lg mb-1"
                  />
                ) : (
                  <a
                    href={msg.fileUrl}
                    download={msg.text}
                    className={msg.sender === "me" ? "underline text-white" : "underline text-blue-700"}
                  >
                    {msg.text}
                  </a>
                )
              ) : (
                msg.text
              )}
              <div className="text-[10px] opacity-70 mt-1">{msg.time}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <div className="flex items-center gap-3 px-4 py-2 bg-white shadow-md fixed bottom-0 w-full ">
        <button onClick={() => fileInputRef.current?.click()}>
          <SvgIcon component={AttachFileIcon} fontSize="medium" className="text-gray-500 hover:text-gray-700" />
        </button>
 
         <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          multiple
          onChange={(e) => handleFileUpload(e, "file")}
        />

        <button onClick={() => imageInputRef.current?.click()}>
          <SvgIcon component={ImageIcon} fontSize="medium" className="text-gray-500 hover:text-gray-700" />
        </button>
      
        <input
          type="file"
          ref={imageInputRef}
          className="hidden"
          accept="image/*"
          multiple
          onChange={(e) => handleFileUpload(e, "image")}
        />

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring focus:border-blue-400"
        />
        <button
          onClick={handleSend}
          className="bg-blue-500 text-white p-3 rounded-full hover:bg-blue-600"
        >
          <SvgIcon component={SendIcon} fontSize="medium" />
        </button>
      </div>
    </div>
  );
};

export default Chat;
