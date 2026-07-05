import "./App.css";
import React from "react";

function App() {
  const [count, setCount] = React.useState(0);
  const [name, setName] = useState("Tuấn Lâm");
  React.useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 2000);
  }, [count, name]);
  return (
    <>
      <h1>I've rendered {count} times!</h1>
    </>
  );
}

export default App;
