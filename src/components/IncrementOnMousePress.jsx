import { useState, useEffect } from "react";

function IncrementOnMousePress() {
  const [count, setCount] = useState(0);
  const [start, setStart] = useState(false);

  useEffect(() => {
    if (!start) return;

    const intervalId = setInterval(() => {
      setCount(c => c + 1);
    }, 200);

    return () => clearInterval(intervalId);
  }, [start]);

  return (
    <>
      <button
        onPointerDown={() => setStart(true)}
        onPointerUp={() => setStart(false)}
        onPointerLeave={() => setStart(false)}
        style={{ userSelect: "none" }}
      >
        Press & Hold
      </button>
      <p>{count}</p>
    </>
  );
}

export default IncrementOnMousePress;
