import "./App.css";
import Greeting from "./Greeting";
import Message from "./Message";
import Button from "./Button";

function App() {
  const handleClick = () => {
    console.log("Кнопка натиснута!");
  };

  return (
    <div>
      <Greeting name="Іван" />
      <Message text="Це друге завдання React" />
      <Button onClick={handleClick} />
    </div>
  );
}

export default App;
