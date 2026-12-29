import { useState } from "react";
import Timer from "./components/Timer";
import "./App.css";

function App() {
  const [isTimerShown, setIsTimerShown] = useState(true);

  const handleToggleTimer = () => {
    setIsTimerShown(!isTimerShown);
  };

  return (
    <>
      {isTimerShown ? <Timer/> : null}
      <button className={isTimerShown ? '' : 'buttonWithMargin'} onClick={handleToggleTimer}>
        Show/Hide timer
      </button>
    </>
  );
}

export default App;
