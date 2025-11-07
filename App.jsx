
import { useState } from "react";
import "./App.css";

export default function App() {
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [breakfast, setBreakfast] = useState("");
  const [lunch, setLunch] = useState("");
  const [dinner, setDinner] = useState("");
  const [snacks, setSnacks] = useState("");
  const [total, setTotal] = useState(null);
  const [remaining, setRemaining] = useState(null);

  const calculate = () => {
    if (!name || !goal || !breakfast || !lunch || !dinner || !snacks) {
      alert("All fields are required!");
      return;
    }
    if ([goal, breakfast, lunch, dinner, snacks].some(v => Number(v) < 0)) {
      alert("Values must be positive!");
      return;
    }

    const totalCal = Number(breakfast) + Number(lunch) + Number(dinner) + Number(snacks);
    const rem = Number(goal) - totalCal;

    setTotal(totalCal);
    setRemaining(rem);
  };

  return (
    <div className="container">
      <h1 className="title">Calorie Tracker</h1>

      <div className="card">
        <h2 className="section-title">Enter Your Details</h2>

        <input className="input" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
        <input className="input" placeholder="Daily Calorie Goal" type="number" value={goal} onChange={(e)=>setGoal(e.target.value)} />

        <h3 className="section-title">Meal Calories</h3>
        <input className="input" placeholder="Breakfast Calories" type="number" value={breakfast} onChange={(e)=>setBreakfast(e.target.value)} />
        <input className="input" placeholder="Lunch Calories" type="number" value={lunch} onChange={(e)=>setLunch(e.target.value)} />
        <input className="input" placeholder="Dinner Calories" type="number" value={dinner} onChange={(e)=>setDinner(e.target.value)} />
        <input className="input" placeholder="Snacks Calories" type="number" value={snacks} onChange={(e)=>setSnacks(e.target.value)} />

        <button className="btn" onClick={calculate}>Calculate Calories</button>
      </div>

      {total !== null && (
        <div className="result-card">
          <h2 className="section-title">Your Summary</h2>
          <p className="info">Name: <span>{name}</span></p>
          <p className="info">Daily Goal: <span>{goal}</span></p>
          <p className="info">Total Consumed: <span>{total}</span></p>
          <p className={remaining < 0 ? "warning" : "success"}>
            Remaining: {remaining} — {remaining < 0 ? "You exceeded your daily calorie goal!" : "You are within your daily goal!"}
          </p>
        </div>
      )}
    </div>
  );
}
