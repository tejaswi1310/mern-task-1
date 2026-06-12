import { useState } from "react";

function UserCard(props) {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Hello {props.name}</h2>
      <p>Button Clicks: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
    </div>
  );
}

export default UserCard;