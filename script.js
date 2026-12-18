
let budget = Number(localStorage.getItem("budget")) || 0;

let expenses = JSON.parse(
    localStorage.getItem("expenses") || "[]"
);

const budgetInput = document.getElementById("budgetInput");
const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");

document.getElementById("expenseDate").value =
    new Date().toISOString().split("T")[0];

function saveData() {
    localStorage.setItem("budget", budget);
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function updateDisplay() {
    let total = expenses.reduce(
        (sum, item) => sum + item.amount, 0
    );

    document.getElementById("budgetDisplay").textContent =
        "₹" + budget.toFixed(2);

    document.getElementById("totalDisplay").textContent =
        "₹" + total.toFixed(2);

    document.getElementById("remainingDisplay").textContent =
        "₹" + (budget - total).toFixed(2);

    renderExpenses();
}

document.getElementById("budgetBtn").addEventListener("click", function() {
    let value = budgetInput.value;

    if (value === "" || !Number.isFinite(Number(value)) || Number(value) < 0) {
        alert("Please enter a valid budget!");
        return;
    }

    budget = Number(value);
    saveData();
    updateDisplay();
    budgetInput.value = "";
});

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("expenseName").value.trim();
    let amount = Number(document.getElementById("expenseAmount").value);
    let category = document.getElementById("expenseCategory").value;
    let date = document.getElementById("expenseDate").value;

    if (!name || !Number.isFinite(amount) || amount <= 0 || !category || !date) {
        alert("Please enter valid expense details!");
        return;
    }

    expenses.push({
        id: Date.now() + Math.random(),
        name: name,
        amount: amount,
        category: category,
        date: date
    });

    saveData();
    expenseForm.reset();

    document.getElementById("expenseDate").value =
        new Date().toISOString().split("T")[0];

    updateDisplay();
});

function renderExpenses() {
    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        expenseList.textContent = "No expenses added yet.";
        return;
    }

    expenses.forEach(function(item) {
        let li = document.createElement("li");

        let details = document.createElement("span");
        details.textContent =
            `${item.name} | ${item.category} | ${item.date} | ₹${item.amount.toFixed(2)}`;

        let button = document.createElement("button");
        button.textContent = "Delete";
        button.className = "delete-btn";

        button.addEventListener("click", function() {
            expenses = expenses.filter(expense => expense.id !== item.id);
            saveData();
            updateDisplay();
        });

        li.appendChild(details);
        li.appendChild(button);

        expenseList.appendChild(li);
    });
}

updateDisplay();
