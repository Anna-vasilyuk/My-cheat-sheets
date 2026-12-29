import { useEffect, useRef, useState } from "react";

const Timer = () => {
  const [date, setDate] = useState(new Date());
  const inputRef = useRef(null);

  const tick = () => {
    setDate(new Date());
  };

  useEffect(() => {
    const timerId = setInterval(() => {
      tick();
    }, 1000);

    return () => {
      console.log("componentWillUnmount");
      clearInterval(timerId);
    };
  }, []);

  return (
    <div>
      Time: <p>{date.toLocaleTimeString()}</p>
      <input type='text' ref={inputRef} />
      <button
        onClick={() => {
          console.log(inputRef.current.value);
        }}
      >
        Get Value
      </button>
    </div>
  );
};

export default Timer;
