import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  // 이름
  // 기술
  // 스텍
  return (
    <div>
      <h2>김칸트</h2>
      <p>여행가기</p>
      <p>JavaScript</p>
      <p>Database</p>
      <p>React</p>
    </div>
  );
}

export default App;
