import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count > 0) {
      console.log("Component did update", count);
    }
  }, [count]);

  return (
    <div>
      <p> Click {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click</button>
    </div>
  );
}

export default App;
