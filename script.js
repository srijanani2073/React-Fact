// Factorial Calculator using React
const { useState, useEffect } = React;
const { createRoot } = ReactDOM;

// Main App Component
function FactorialApp() {
    const [activeTab, setActiveTab] = useState('calculate');
    const [inputNumber, setInputNumber] = useState(5);
    const [rangeStart, setRangeStart] = useState(1);
    const [rangeEnd, setRangeEnd] = useState(10);
    const [result, setResult] = useState(null);
    const [factorialTable, setFactorialTable] = useState([]);
    const [calculationSteps, setCalculationSteps] = useState([]);

    // Function to calculate factorial using iterative method
    const calculateFactorialIterative = (n) => {
        if (n < 0) {
            return { result: null, error: 'Factorial is not defined for negative numbers', steps: [] };
        }
        if (n === 0 || n === 1) {
            return { 
                result: BigInt(1), 
                steps: [`${n}! = 1 (by definition)`], 
                calculation: `${n}! = 1`
            };
        }

        let factorial = BigInt(1);
        const steps = [];
        let calculation = `${n}! = `;
        const factors = [];

        for (let i = 1; i <= n; i++) {
            factorial *= BigInt(i);
            factors.push(i);
            if (i <= 10 || i === n) { // Show first 10 steps and the last one for large numbers
                steps.push(`Step ${i}: ${i <= 10 ? factors.slice(0, i).join(' × ') : `1 × 2 × ... × ${i}`} = ${factorial.toString()}`);
            }
        }

        calculation += factors.join(' × ') + ` = ${factorial.toString()}`;
        
        return { 
            result: factorial, 
            steps: steps,
            calculation: calculation
        };
    };

    // Function to calculate factorial using recursive method (for educational display)
    const calculateFactorialRecursive = (n) => {
        if (n < 0) return null;
        if (n === 0 || n === 1) return BigInt(1);
        return BigInt(n) * calculateFactorialRecursive(n - 1);
    };

    // Generate recursive steps for display
    const generateRecursiveSteps = (n) => {
        if (n < 0) return [];
        if (n === 0 || n === 1) return [`${n}! = 1`];
        
        const steps = [];
        let current = n;
        
        // Show the recursive breakdown
        while (current > 1) {
            steps.push(`${current}! = ${current} × ${current - 1}!`);
            current--;
        }
        steps.push(`1! = 1`);
        
        return steps;
    };

    // Handle single factorial calculation
    const handleCalculateFactorial = () => {
        const num = parseInt(inputNumber);
        
        if (isNaN(num)) {
            setResult({ error: 'Please enter a valid number', number: inputNumber });
            setCalculationSteps([]);
            return;
        }

        if (num > 170) {
            setResult({ 
                error: 'Number too large! Please enter a number ≤ 170 to avoid overflow', 
                number: num 
            });
            setCalculationSteps([]);
            return;
        }

        const factorialResult = calculateFactorialIterative(num);
        
        if (factorialResult.error) {
            setResult({ 
                error: factorialResult.error, 
                number: num 
            });
            setCalculationSteps([]);
        } else {
            setResult({
                number: num,
                factorial: factorialResult.result.toString(),
                calculation: factorialResult.calculation
            });
            
            // Combine iterative and recursive steps for educational value
            const iterativeSteps = factorialResult.steps;
            const recursiveSteps = generateRecursiveSteps(num);
            
            setCalculationSteps({
                iterative: iterativeSteps,
                recursive: recursiveSteps.slice(0, Math.min(10, recursiveSteps.length)) // Limit recursive display
            });
        }
    };

    // Generate factorial table for a range
    const generateFactorialTable = (start, end) => {
        const table = [];
        const validStart = Math.max(0, parseInt(start) || 0);
        const validEnd = Math.min(25, parseInt(end) || 10); // Limit to 25 to prevent performance issues
        
        for (let i = validStart; i <= validEnd; i++) {
            const factorialResult = calculateFactorialIterative(i);
            if (!factorialResult.error) {
                table.push({
                    number: i,
                    factorial: factorialResult.result.toString()
                });
            }
        }
        
        return table;
    };

    // Handle range factorial generation
    const handleGenerateTable = () => {
        const start = parseInt(rangeStart) || 0;
        const end = parseInt(rangeEnd) || 10;
        
        if (start > end) {
            setFactorialTable([]);
            return;
        }

        if (end > 25) {
            alert('Range too large! Maximum end value is 25 for performance reasons.');
            return;
        }
        
        const table = generateFactorialTable(start, end);
        setFactorialTable(table);
    };

    // Auto-calculate on component mount
    useEffect(() => {
        handleCalculateFactorial();
    }, []);

    // Format large numbers with commas for readability
    const formatNumber = (numStr) => {
        if (numStr.length <= 10) {
            return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        }
        return numStr.slice(0, 50) + '...'; // Truncate very long numbers
    };

    // Handle input changes
    const handleInputNumberChange = (e) => {
        setInputNumber(e.target.value);
    };

    const handleRangeStartChange = (e) => {
        setRangeStart(e.target.value);
    };

    const handleRangeEndChange = (e) => {
        setRangeEnd(e.target.value);
    };

    // Switch tabs
    const switchTab = (tab) => {
        setActiveTab(tab);
        if (tab === 'table') {
            handleGenerateTable();
        }
    };

    return React.createElement('div', { className: 'container' },
        // Title
        React.createElement('h1', { className: 'title' }, 'Factorial Calculator'),
        React.createElement('p', { className: 'subtitle' }, 
            'Calculate factorial (n!) = n × (n-1) × (n-2) × ... × 2 × 1'
        ),
        
        // Info Panel
        React.createElement('div', { className: 'info-panel' },
            React.createElement('h4', null, 'Quick Facts:'),
            React.createElement('p', null, '• 0! = 1 and 1! = 1 (by mathematical definition)'),
            React.createElement('p', null, '• 5! = 5 × 4 × 3 × 2 × 1 = 120'),
            React.createElement('p', null, '• Factorial grows very quickly: 10! = 3,628,800'),
            React.createElement('p', null, '• Negative numbers do not have factorials')
        ),

        // Tabs
        React.createElement('div', { className: 'tabs' },
            React.createElement('button', {
                className: `tab ${activeTab === 'calculate' ? 'active' : ''}`,
                onClick: () => switchTab('calculate')
            }, 'Calculate Factorial'),
            React.createElement('button', {
                className: `tab ${activeTab === 'table' ? 'active' : ''}`,
                onClick: () => switchTab('table')
            }, 'Factorial Table')
        ),

        // Calculate Factorial Tab
        activeTab === 'calculate' && React.createElement('div', null,
            React.createElement('div', { className: 'input-section' },
                React.createElement('div', { className: 'input-group' },
                    React.createElement('label', { htmlFor: 'factorialNum' }, 'Number (n):'),
                    React.createElement('input', {
                        type: 'number',
                        id: 'factorialNum',
                        value: inputNumber,
                        onChange: handleInputNumberChange,
                        min: 0,
                        max: 170
                    }),
                    React.createElement('button', {
                        className: 'button',
                        onClick: handleCalculateFactorial
                    }, 'Calculate n!')
                )
            ),

            // Factorial Result
            result && React.createElement('div', { className: 'result-section' },
                React.createElement('div', {
                    className: `factorial-result ${result.error ? 'error' : 'success'} ${result.factorial && result.factorial.length > 20 ? 'large-number' : ''}`
                }, result.error ? result.error : 
                    `${result.number}! = ${formatNumber(result.factorial)}`
                ),

                // Calculation Steps
                calculationSteps.iterative && calculationSteps.iterative.length > 0 && React.createElement('div', { className: 'calculation-display' },
                    React.createElement('h4', null, 'Iterative Calculation:'),
                    ...calculationSteps.iterative.slice(0, 8).map((step, index) => 
                        React.createElement('p', { key: index }, step)
                    ),
                    calculationSteps.iterative.length > 8 && React.createElement('p', null, '... (steps abbreviated for large numbers)'),
                    result.calculation && React.createElement('div', { className: 'final-calculation' },
                        result.calculation.length > 100 ? 
                            result.calculation.slice(0, 100) + '...' : 
                            result.calculation
                    )
                ),

                // Recursive explanation (for educational purposes)
                calculationSteps.recursive && calculationSteps.recursive.length > 0 && result.number <= 10 && 
                React.createElement('div', { className: 'calculation-display' },
                    React.createElement('h4', null, 'Recursive Breakdown:'),
                    ...calculationSteps.recursive.map((step, index) => 
                        React.createElement('p', { key: index }, step)
                    )
                )
            )
        ),

        // Factorial Table Tab
        activeTab === 'table' && React.createElement('div', null,
            React.createElement('div', { className: 'input-section' },
                React.createElement('div', { className: 'input-group' },
                    React.createElement('label', { htmlFor: 'rangeStart' }, 'Start:'),
                    React.createElement('input', {
                        type: 'number',
                        id: 'rangeStart',
                        value: rangeStart,
                        onChange: handleRangeStartChange,
                        min: 0,
                        max: 25
                    }),
                    React.createElement('label', { htmlFor: 'rangeEnd' }, 'End:'),
                    React.createElement('input', {
                        type: 'number',
                        id: 'rangeEnd',
                        value: rangeEnd,
                        onChange: handleRangeEndChange,
                        min: 0,
                        max: 25
                    }),
                    React.createElement('button', {
                        className: 'button',
                        onClick: handleGenerateTable
                    }, 'Generate Table')
                )
            ),

            // Factorial Table Display
            React.createElement('div', { className: 'result-section' },
                React.createElement('h3', null, 
                    factorialTable.length > 0 
                        ? `Factorial Table (${factorialTable.length} entries):`
                        : 'Factorial Table:'
                ),
                React.createElement('div', { className: 'factorial-table' },
                    factorialTable.length === 0 
                        ? React.createElement('div', { className: 'no-results' }, 
                            'Generate factorial table using the controls above')
                        : factorialTable.map((item, index) => 
                            React.createElement('div', {
                                key: index,
                                className: 'factorial-item',
                                onClick: () => {
                                    setInputNumber(item.number);
                                    setActiveTab('calculate');
                                    setTimeout(() => handleCalculateFactorial(), 100);
                                },
                                title: `Click to calculate ${item.number}!`
                            }, 
                                React.createElement('div', { className: 'number' }, `${item.number}!`),
                                React.createElement('div', { className: 'result' }, formatNumber(item.factorial))
                            )
                        )
                )
            )
        )
    );
}

// Render the app
document.addEventListener('DOMContentLoaded', function() {
    const root = createRoot(document.getElementById('root'));
    root.render(React.createElement(FactorialApp));
});