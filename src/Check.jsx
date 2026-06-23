import React, { useState } from 'react';
import PieTest from './PieTest';
import "./Check.css";
const Check = () => {
  const [form, setForm] = useState({ age: '', height: '', weight: '', gender: '' });
  const [bmi, setBmi] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleClick = () => {
    const age = Number(form.age);
    const heightCm = Number(form.height);
    const weightKg = Number(form.weight);

    if (!age || !heightCm || !weightKg || !form.gender) {
      alert('Please fill all fields correctly.');
      return;
    }

    const heightM = heightCm / 100;
    const calculatedBmi = weightKg / (heightM * heightM);
    setBmi(calculatedBmi.toFixed(1));
  };

  return (
    <>
    <header className="header">
        <hr />
        <h1>BMI CALCULATOR</h1>
        <hr />
      </header>
    <div className="check-container">
      <div className="container">
        <label className="heading">Age:</label>
        <br />
        <input
          type="text"
          className="input-btn"
          onChange={handleChange}
          name="age"
          value={form.age}
        />
        <br />
        <br />

        <label className="heading">Height (cm):</label>
        <br />
        <input
          type="text"
          className="input-btn"
          onChange={handleChange}
          name="height"
          value={form.height}
        />
        <br />
        <br />

        <label className="heading">Weight (kg):</label>
        <br />
        <input
          type="text"
          className="input-btn"
          onChange={handleChange}
          name="weight"
          value={form.weight}
        />
        <br />
        <br />

        <label className="heading">Gender:</label>
        <br />
        <input
          type="radio"
          name="gender"
          value="male"
          checked={form.gender === 'male'}
          onChange={handleChange}
          className="radio-btn"
        />
        <span className="heading">Male</span>
        <input
          type="radio"
          name="gender"
          value="female"
          checked={form.gender === 'female'}
          onChange={handleChange}
          className="radio-btn"
        />
        <span className="heading">Female</span>
        <br />
        <br />

        <button id="calculate-btn" onClick={handleClick}>
          Calculate BMI
        </button>

        {bmi !== null && (
          <div>
            <h2>BMI : </h2>
            <p className="result"> {bmi}</p>
          </div>
        )}
      </div>
      <div className='pie'>
        <PieTest bmi={bmi} category={bmi !== null ? getCategory(bmi) : ''} />
        <div className="legend">
  <div className="legend-item">
    <span className="color-box underweight"></span>
    Underweight
  </div>

  <div className="legend-item">
    <span className="color-box normal"></span>
    Normal
  </div>

  <div className="legend-item">
    <span className="color-box overweight"></span>
    Overweight
  </div>

  <div className="legend-item">
    <span className="color-box obese"></span>
    Obese
  </div>

</div>
    </div>
    
    </div>
    </>
  );

  function getCategory(bmiValue) {
    const value = Number(bmiValue);
    if (value < 18.5) return 'Underweight';
    if (value < 25) return 'Normal';
    if (value < 30) return 'Overweight';
    return 'Obese';
  }
  
};

export default Check;
