import { useState } from 'react';
import './Calc.css'


const Calc = () => {
    const [input, setInput]= useState('');
    const handleClick = (value) => {
        setInput((prev) => prev + value);
    };

    const handleClear = () =>{
        setInput('');
    };

    const handleCalculate = ()=>{
        try{
            setInput(eval(input).toString());
        }catch{
            setInput('Erro');
        }
    }

  return (
     <div className="calculadora-container">
      <h1>Calculadora</h1>

      <input
        type="text"
        value={input}
        readOnly
        className="display"
      />

      <div className="botoes-container">
        <button onClick={() => handleClick('/')}>/</button>
        <button onClick={() => handleClick('*')}>*</button>
        <button onClick={() => handleClick('-')}>-</button>
        <button onClick={() => handleClick('+')}>+</button>
      </div>

      <div className="numbers">
        {[7, 8, 9].map((num) => (
          <button key={num} onClick={() => handleClick(num.toString())}>{num}</button>
        ))}
      </div>

      <div className="numbers">
        {[4, 5, 6].map((num) => (
          <button key={num} onClick={() => handleClick(num.toString())}>{num}</button>
        ))}
      </div>

      <div className="numbers">
        {[1, 2, 3].map((num) => (
          <button key={num} onClick={() => handleClick(num.toString())}>{num}</button>
        ))}
      </div>

      <div className="numbers">
        <button onClick={handleClear}>C</button>
        <button onClick={() => handleClick('0')}>0</button>
        <button onClick={handleCalculate}>=</button>
      </div>
    </div>
  );
};

export default Calc
