import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {
  const [color, setColor] = useState("green");

  const [value, setValue] = useState(0);

  const [isOn, setIsOn] = useState(false);

  let max = 2;
  let min = 0;

  const handleToggle = () => setIsOn(!isOn);

  const getGradient = (color) => {
    switch (color) {
      case "red":
        return "linear-gradient(to right,rgba(240, 24, 28, 1) 100%, rgba(242, 78, 78, 1) 100%, rgba(242, 121, 123, 1) 0%)";

      case "green":
        return "linear-gradient(to right,rgba(14, 143, 23, 1) 0%, rgba(36, 212, 109, 1) 50%, rgba(129, 252, 158, 1) 100%)";

      case "blue":
        return "linear-gradient(to right,rgba(162, 212, 232, 1) 0%, rgba(81, 186, 224, 1) 50%, rgba(15, 114, 171, 1) 100%)";

      case "purple":
        return "linear-gradient(to right,rgba(213, 162, 232, 1) 0%, rgba(169, 81, 224, 1) 50%, rgba(116, 15, 171, 1) 100%)";

        break;

      default:
        break;
    }
  };

  const getBack = (color) => {
    switch (color) {
      case "red":
        return "#F08080";
      case "green":
        return "#98FB98";
      case "blue":
        return "#87CEFA";
      case "purple":
        return "#D099E7";

      default:
        break;
    }
  };

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <div className="App">
      <div className="main">
        <div className="asymmetri">
          <h1>ASYMMETRI</h1>
        </div>

        <div className="select">
          <select
            value={color}
            className="choose"
            onChange={(e) => setColor(e.target.value)}
          >
            <option value="green">Green</option>
            <option value="blue">Blue</option>
            <option value="red">Red</option>
            <option value="purple">Purple</option>
          </select>
        </div>

        {/* range */}
        <div className="range">
          <input
            type="range"
            className="myRange"
            min={min}
            max={max}
            step="1"
            value={value}
            onChange={handleChange}
            style={{
              background: `linear-gradient(to right, ${color} 0%, ${color} ${
                (value / max) * 100
              }%, #d3d3d3 ${(value / 2) * 100}%, #d3d3d3 100%)`,
            }}
          />
        </div>

        <div className="floating" style={{border: `2px solid ${color}`}}>
          <input type="text" />
          <label   style={{ color: color }} >Total Items</label>
        </div>

        <div className="floating" style={{border: `2px solid ${color}`}}>
          <input type="text" />
          <label style={{ color: color }} >Items in Line</label>
        </div>

        <div className="reverse">
          <label htmlFor="">Reverse</label>
          <div
            className="toggle-container"
            onClick={handleToggle}
            style={{ backgroundColor: `${isOn ? getBack(color) : ""}` }}
          >
            <div
              className={`toggle-circle ${isOn ? "on" : ""}`}
              style={{ backgroundColor: `${isOn ? color : "white"}` }}
            ></div>
          </div>
        </div>
        
      </div>

      <div
        style={{
          border: "2px solid black",
          borderRadius: "15px",
          width: "80%",
          overflow: "hidden",
        }}
      >
        <div
          className="trans"
          style={{
            height: "20px",
            background: getGradient(color),
            backgroundSize: `100% 100%`,
            backgroundPosition: "left",
            animation: isOn
              ? `fillReverse ${
                  value == 0 ? 2 : max - value == 0 ? 0.5 : max - value
                }s linear infinite`
              : `fillReset ${
                  value == 0 ? 2 : max - value == 0 ? 0.5 : max - value
                }s linear infinite`,
          }}
        >
          hiii
        </div>
      </div>
    </div>
  );
}

export default App;
