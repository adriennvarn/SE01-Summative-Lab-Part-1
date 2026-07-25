/****** Arithmetic functions *******/
function add(a, b) {
    const result = a + b
    addHistoryEntry(a, b, "+", result)
}

function subtract(a, b) {
    const result = a - b
    addHistoryEntry(a, b, "-", result)
}

function multiply(a, b) {
    const result = a * b
    addHistoryEntry(a, b, "*", result)
}

function divide(a, b) {
    if (b === 0) {
        console.log("Divide by zero error.")
        return
    }
    const result = a / b
    addHistoryEntry(a, b, "/", result)
}

/****** History  *******/
// Initialize array
const calculationHistory = []

// History entry creator
function addHistoryEntry(operand1, operand2, operator, result) {
    const historyEntry = {
        "operand1": operand1,
        "operand2": operand2,
        "operator": operator,
        "result": result
    }
    calculationHistory.push(historyEntry)
}

// History display
function displayHistory() {
    console.log("CALCULATION HISTORY:")
    if (calculationHistory.length === 0) {
        console.log("No history to display.")
    } else {
        calculationHistory.forEach(item => {
            console.log(`• ${item.operand1} ${item.operator} ${item.operand2} = ${item.result}`)
        });
    }
}



/***** DEBUG ******/

// Display history with no entries
displayHistory()

// Manually add entries
addHistoryEntry(1, 2, "+", 3)
addHistoryEntry(2, 4, "*", 8)

// Verify manual entries
displayHistory()


// Add entries via arithmetic functions
add(1, 2)
subtract(1, 2)
multiply(1, 2)
divide(1, 2)

// Verify history after arithmetic functions
displayHistory()