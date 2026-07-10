const currentDisplay = document.getElementById('current');
const historyDisplay = document.getElementById('history');
const buttons = document.querySelectorAll('.btn');

let expression = '';
let isEvaluated = false;

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const action = button.id;
    const value = button.getAttribute('data-val');

    // 1. Clear everything
    if (action === 'clear') {
      expression = '';
      currentDisplay.innerText = '0';
      historyDisplay.innerText = '';
      return;
    }

    // 2. Delete last character
    if (action === 'delete') {
      if (isEvaluated) {
        expression = '';
        currentDisplay.innerText = '0';
        isEvaluated = false;
      } else {
        expression = expression.slice(0, -1);
        currentDisplay.innerText = expression || '0';
      }
      return;
    }

    // 3. Evaluate the expression
    if (action === 'equals') {
      if (!expression) return;
      try {
        // Map visual symbols to JavaScript Math functions
        let evalString = expression
          .replace(/×/g, '*')
          .replace(/÷/g, '/')
          .replace(/π/g, 'Math.PI')
          .replace(/e/g, 'Math.E')
          .replace(/sin\(/g, 'Math.sin(')
          .replace(/cos\(/g, 'Math.cos(')
          .replace(/tan\(/g, 'Math.tan(')
          .replace(/log\(/g, 'Math.log10(')
          .replace(/ln\(/g, 'Math.log(')
          .replace(/sqrt\(/g, 'Math.sqrt(')
          .replace(/\^/g, '**');

        // Evaluate the sanitized string
        let result = eval(evalString);

        // Fix floating point precision errors (e.g., 0.1 + 0.2 = 0.30000000000000004)
        result = Math.round(result * 1e12) / 1e12;

        // Update displays
        historyDisplay.innerText = expression + ' =';
        currentDisplay.innerText = result;
        
        // Save result for continued calculations
        expression = result.toString();
        isEvaluated = true;
      } catch (error) {
        currentDisplay.innerText = 'Error';
        setTimeout(() => {
          currentDisplay.innerText = expression || '0';
        }, 1500);
      }
      return;
    }

    // 4. Handle number and operator inputs
    if (value) {
      // If a calculation was just finished and the user starts typing a new number, reset.
      // If they type an operator, continue from the previous result.
      if (isEvaluated) {
        if (['+', '-', '×', '÷', '^'].includes(value)) {
          expression += value;
        } else {
          expression = value;
          historyDisplay.innerText = '';
        }
        isEvaluated = false;
      } else {
        expression += value;
      }
      
      currentDisplay.innerText = expression;
    }
  });
});