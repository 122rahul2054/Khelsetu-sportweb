import React, { useState } from "react";

// Update groups with sport-related icons
const groups = [
  { name: "Stratford Athletic Association", icon: "🏟️" },
  { name: "Aspire Zone Foundation", icon: "🏋️" },
  { name: "Pro Kabaddi League (PKL) Communities", icon: "🤼" },
  { name: "Mumbai Cricket Association (MCA)", icon: "🏏" },
  { name: "Maharashtra Kho-Kho Association", icon: "🏃" },
  { name: "Tennis Ball Cricket Federation of India (TBCFI)", icon: "🎾" },
  { name: "Chennai Super Kings Fan Club", icon: "🦁" },
  { name: "Bengaluru Football Club Supporters", icon: "⚽" },
  { name: "Delhi Gymkhana Club", icon: "🏊" },
  { name: "Kolkata Knight Riders Fan Group", icon: "🏏" },
  { name: "Punjab Kings Supporters Club", icon: "🏏" },
  { name: "Tamil Nadu Athletic Association", icon: "🏃" },
  { name: "Maharashtra Badminton Association", icon: "🏸" },
  { name: "Goa Football Development Council", icon: "⚽" },
  { name: "Andhra Pradesh Cricket Association", icon: "🏏" },
  { name: "Rajasthan Sports Club", icon: "🏏" },
  { name: "Kerala State Sports Council", icon: "🏋️" },
  { name: "Mysore Palace Wrestling Club", icon: "🤼" },
  { name: "Hockey Association of India", icon: "🏒" },
  { name: "Mumbai Running Club", icon: "🏃" },
  { name: "Uttar Pradesh Basketball Association", icon: "🏀" },
  { name: "Bihar Kabaddi Federation", icon: "🤼" },
  { name: "Gujarat State Table Tennis Association", icon: "🏓" },
  { name: "Odisha Cricket Association", icon: "🏏" },
  { name: "Assam State Sports Council", icon: "🏐" },
  { name: "Haryana Kabaddi Association", icon: "🤼" },
  { name: "Madhya Pradesh Cricket Academy", icon: "🏏" },
  { name: "Telangana State Athletics Federation", icon: "🏃" },
  { name: "Karnataka Tennis Association", icon: "🎾" },
  { name: "Delhi Kho-Kho Association", icon: "🤼" },
  { name: "Sikkim Archery Association", icon: "🏹" },
  { name: "Himachal Pradesh Badminton Association", icon: "🏸" },
  { name: "Maharashtra State Football Association", icon: "⚽" },
  { name: "Goa Swimming Association", icon: "🏊" },
  { name: "West Bengal Sports Association", icon: "🏃" },
  { name: "Uttarakhand Badminton Association", icon: "🏸" },
];

const sampleChats = {
  "Stratford Athletic Association": [
    { user: "Alex", message: "Looking forward to the game next weekend!" },
    { user: "Sam", message: "Yes! The team looks solid this season." },
    { user: "Mia", message: "Has anyone seen the new player? He's amazing!" },
    { user: "Chris", message: "I heard he's breaking records in practice." },
    { user: "Jordan", message: "Can't wait to see him play in the match!" },
    { user: "Taylor", message: "What time does the game start?" },
    { user: "Alex", message: "It's at 3 PM this Saturday." },
    { user: "Sam", message: "I'll be there an hour early to grab good seats!" },
    { user: "Jordan", message: "Let's do a group cheer before the game!" },
    { user: "Mia", message: "Absolutely! We should all wear our team colors." },
  ],
  "Aspire Zone Foundation": [
    { user: "John", message: "How's the training facility?" },
    { user: "Sarah", message: "Top-notch, I’ve been here for a week, loving it!" },
  ],
  "Pro Kabaddi League (PKL) Communities": [
    { user: "Raj", message: "PKL this year is going to be lit!" },
    { user: "Anita", message: "I’m cheering for U Mumba all the way!" },
  ],
  "Mumbai Cricket Association (MCA)": [
    { user: "Rohit", message: "Who’s excited for IPL auctions?" },
    { user: "Virat", message: "Definitely! Hoping for a strong squad." },
  ],
  "Maharashtra Kho-Kho Association": [
    { user: "Vikas", message: "Kho-Kho needs more recognition!" },
    { user: "Sneha", message: "True, such a thrilling sport!" },
  ],
  "Tennis Ball Cricket Federation of India (TBCFI)": [
    { user: "Amar", message: "Tennis ball cricket is underrated!" },
    { user: "Shyam", message: "Agreed! It’s a fun and fast-paced game." },
  ],
};

const Discussion = () => {
  const [selectedGroup, setSelectedGroup] = useState(groups[0].name);
  const [chats, setChats] = useState(sampleChats[selectedGroup] || []);
  const [newMessage, setNewMessage] = useState("");

  const handleGroupClick = (group) => {
    setSelectedGroup(group.name);
    setChats(sampleChats[group.name] || []);
  };

  const handleSendMessage = () => {
    if (newMessage.trim() !== "") {
      const updatedChats = [...chats, { user: "You", message: newMessage }];
      setChats(updatedChats);
      setNewMessage("");
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      handleSendMessage();
      event.preventDefault(); // Prevents adding a new line in the input
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-teal-500 to-blue-700">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-teal-400 text-white p-6 shadow-lg">
        <h1 className="text-4xl font-bold tracking-wide">Sport Connect</h1>
      </header>

      {/* Main content */}
      <div className="flex flex-1 min-h-0 p-4 sm:p-10">
        {/* Sidebar for Groups */}
        <nav className="w-full sm:w-1/4 bg-white p-6 rounded-lg shadow-lg border-r-2 border-gray-300 overflow-y-auto h-screen">
          <h2 className="text-2xl font-bold mb-6 text-gray-700">Communities</h2>
          <ul>
            {groups.map((group, index) => (
              <li
                key={index}
                className={`flex items-center p-3 mb-3 cursor-pointer rounded-lg transition-all duration-300 ${
                  group.name === selectedGroup
                    ? "bg-gradient-to-r from-teal-400 to-blue-500 text-white shadow-md scale-105"
                    : "bg-white text-gray-800 hover:bg-teal-100"
                } hover:shadow-lg`}
                onClick={() => handleGroupClick(group)}
              >
                <span className="text-3xl mr-4">{group.icon}</span>
                <span className="hidden sm:inline">{group.name}</span>
              </li>
            ))}
          </ul>
        </nav>

        {/* Chat Window */}
        <div className="flex-1 flex flex-col bg-gray-100 rounded-lg shadow-lg ml-6">
          <div className="p-6 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-t-lg">
            <h3 className="text-3xl font-semibold">{selectedGroup}</h3>
          </div>

          <div className="flex-1 overflow-hidden p-6 bg-white flex flex-col rounded-b-lg">
            {/* Chat messages, scrollable */}
            <div className="flex-1 overflow-y-auto mb-4 max-h-[calc(100vh-200px)]">
              {chats.map((chat, index) => (
                <div key={index} className="mb-3 p-3 rounded-lg bg-gray-200">
                  <strong className="text-blue-600">{chat.user}: </strong>
                  <span>{chat.message}</span>
                </div>
              ))}
            </div>

            {/* Message Input (Sticky) */}
            <div className="sticky bottom-0 bg-white p-4 border-t-2 border-gray-300 flex items-center">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-4 focus:ring-teal-500 transition-all"
              />
              <button
                onClick={handleSendMessage}
                className="ml-4 bg-gradient-to-r from-blue-500 to-teal-400 text-white px-6 py-3 rounded-full shadow-lg hover:bg-teal-600 transition-all duration-300"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Discussion;
