const express = require('express');
const app = express();

app.get('/calculate', (req, res) => {
  const { a, b, operation } = req.query;
  if (!a || !b || !operation) return res.status(400).json({ error: 'Missing parameters' });
  
  const num1 = parseFloat(a);
  const num2 = parseFloat(b);
  if (isNaN(num1) || isNaN(num2)) return res.status(400).json({ error: 'a and b must be numbers' });
  
  let result;
  switch(operation) {
    case 'add': result = num1 + num2; break;
    case 'subtract': result = num1 - num2; break;
    case 'multiply': result = num1 * num2; break;
    case 'divide': 
      if (num2 === 0) return res.status(400).json({ error: 'Division by zero' });
      result = num1 / num2; break;
    default: return res.status(400).json({ error: 'Invalid operation' });
  }
  
  res.json({ a: num1, b: num2, operation, result });
});

app.listen(3010, () => console.log('Simple Calculator API on port 3010'));
