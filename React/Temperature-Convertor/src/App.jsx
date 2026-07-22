import { useState } from "react";

function App() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  const celToFah = (value) => {
    return (value * 9) / 5 + 32;
  };

  const handleCelToFah = (e) => {
    const value = e.target.value;

    setCelsius(value);

    if (value === "") {
      setFahrenheit("");
    } else {
      const numValue = parseFloat(value);
      if (!isNaN(numValue)) {
        const res = celToFah(numValue);
        setFahrenheit(res);
      }
    }
  };

  const fahToCel = (value) => {
    return ((value - 32) * 5) / 9;
  };

  const handleFahToCel = (e) => {
    const value = e.target.value;

    setFahrenheit(value);

    if (value === "") {
      setCelsius("");
    } else {
      const numValue = parseFloat(value);
      if (!isNaN(numValue)) {
        const res = fahToCel(numValue);
        setCelsius(res);
      }
    }
  };

  const formatValue = (value) => {
    if (value === "") return "";
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return value;

    if (Number.isInteger(numValue)) {
      return numValue.toString();
    }
    return numValue.toFixed(2);
  };

  return (
    <div className="container">
      <h1>Temperature Converter</h1>
      <div className="input-group">
        <div className="field">
          <label htmlFor="celsius">Celsius</label>
          <input
            id="celsius"
            type="number"
            value={formatValue(celsius)}
            onChange={handleCelToFah}
            placeholder="0"
          />
        </div>

        <div className="field">
          <label htmlFor="fahrenheit">Fahrenheit</label>
          <input
            id="fahrenheit"
            type="number"
            value={formatValue(fahrenheit)}
            onChange={handleFahToCel}
            placeholder="32"
          />
        </div>
      </div>
    </div>
  );
}

export default App;
