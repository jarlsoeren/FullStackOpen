import { useState } from 'react'

const Button = ({count, setCount, name}) => {

  const updatedCount = count + 1;
  
  const handleCount = () => (setCount(updatedCount));

  return(
    <>
      <button onClick={handleCount}>{name}</button>
    </>
  );
};

const StatisticLine = ({name, value}) => <tr><td>{name}</td><td>{value}</td> </tr>;

const Statistics = (props) => {

  const all = props.good + props.neutral + props.bad;
  const average = (props.good - props.bad) / all;
  const positive = props.good / all * 100;

  if (all != 0){
    return(
      <>
        <StatisticLine name="good" value={props.good}/>
        <StatisticLine name="neutral" value={props.neutral}/>
        <StatisticLine name="bad" value={props.bad}/>
        <StatisticLine name="all" value={all}/>
        <StatisticLine name="average" value={average}/>
        <StatisticLine name="positive" value={positive.toString() + " %"}/>
      </>
    )
  }
  return(
    <p>{"No feedback given"}</p>
  );
  
};

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  return (
    <div>
      <h1>{"give feedback"}</h1>
      <Button count={good} setCount={setGood} name="good"/>
      <Button count={neutral} setCount={setNeutral} name="neutral"/>
      <Button count={bad} setCount={setBad} name="bad"/>
      
      <h1>statistics</h1>
      <Statistics good={good} setGood={setGood} neutral={neutral} setNeutral={setNeutral} bad={bad} setBad={setBad}/>
      
    </div>
  );
};

export default App;