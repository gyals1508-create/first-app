import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import Gugudan from "./Gugudan.jsx";
import GugudanGPT from "./GugudanGPT.jsx";
import GugudanGame from "./GugudanGame.jsx";

// index.html 의 root를 찾아서 App.jsx를 화면에 표시함
createRoot(document.getElementById("root")).render(<GugudanGame />);
