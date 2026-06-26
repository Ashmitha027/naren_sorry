import { useState } from "react";

export default function Welcome({ next }) {
  const [noStyle, setNoStyle] = useState({});

  function moveButton() {
    setNoStyle({
      position: "absolute",
      left: Math.random() * 250 + "px",
      top: Math.random() * 180 + "px",
    });
  }

  return (
    <div className="card">
      <h1>Hey Naren... 👋</h1>

      <p>
        I know this is unexpected.
      </p>

      <p>
        I made something just for you.
      </p>

      <p>
        It'll only take about 2 minutes.
      </p>

      <p>
        Will you hear me out?
      </p>

      <div className="buttons">
        <button onClick={next}>
          ❤️ Yes
        </button>

        <button
          style={noStyle}
          onMouseEnter={moveButton}
        >
          💔 No
        </button>
      </div>
    </div>
  );
}