import Navbar from "../components/Navbar";
import ChatBox from "../components/ChatBox";
import MessageInput from "../components/MessageInput";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home">
      <Navbar />
      <ChatBox />
      <MessageInput />
    </div>
  );
}

export default Home;