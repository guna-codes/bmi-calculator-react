import { useState } from "react";
import { PieChart, Pie } from "recharts";


function PieTest({bmi,category}) {
const getColor = () => {
  if (category === "Underweight") return "blue";
  if (category === "Normal") return "green";
  if (category === "Overweight") return "orange";
  return "red";
};
<h2 style={{ color: getColor() }}>
  {category}
</h2>
  const data =
  bmi === null
    ? [
        { name: "Underweight", value: 25, fill: "rgb(137, 177, 220)" },
        { name: "Normal", value: 25, fill: "rgb(153, 239, 183)" },
        { name: "Overweight", value: 25, fill: "rgb(238, 240, 155)" },
        { name: "Obese", value: 25, fill: "rgb(236, 154, 161)" }
      ]
    : [{ name: category, value: 50, fill: getColor() }];

    const getQuote = () => {
  if (category === "Underweight")
    return "Focus on nutritious meals and healthy weight gain.";

  if (category === "Normal")
    return "🎉Great job! Maintain your healthy lifestyle.";

  if (category === "Overweight")
    return "Small daily habits can lead to big health improvements.";

  if (category === "Obese")
    return "Every healthy choice is a step toward a healthier future.";

  return "Calculate your BMI to know your health status.";
};
  return (
    <div>
      <h1 className="title">Chart Test</h1>
      <h2> Status : {category}</h2>

      <PieChart width={400} height={400} >
        
        <Pie
          data={data}
          dataKey="value"
          cx={200}
          cy={200}
          outerRadius={100}
          fill={getColor()}
          label={({ name }) => name}
          // fill="red 25% blue 25% green 25% yellow 25%"
        />
      </PieChart>
      <h2 className="quote">{getQuote()}</h2>
    </div>
  );
}

export default PieTest;