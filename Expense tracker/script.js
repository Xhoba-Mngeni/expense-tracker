let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

document.getElementById("add").addEventListener("click", addExpense);

function addExpense() {
    const name = document.getElementById("name").value;
    const amount = document.getElementById("amount").value;

    if (name.trim() === "" || amount === "") {
        alert("Please enter both fields");
        return;
    }

    const expense = {
        id: Date.now(),
        name,
        amount: Number(amount)
    };

    expenses.push(expense);
    saveData();
    displayExpenses();
    clearInputs();
}

function clearInputs() {
    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
}

function deleteExpense(id) {
    expenses = expenses.filter((expense) => expense.id !== id);
    saveData();
    displayExpenses();
}

function displayExpenses() {
    const list = document.getElementById("list");
    list.innerHTML = "";

    let total = 0;

    expenses.forEach((expense) => {
        total += expense.amount;

        const li = document.createElement("li");
        li.innerHTML = `
            ${expense.name} - R${expense.amount}
            <button class="delete-btn" onclick="deleteExpense(${expense.id})">X</button>
        `;
        list.appendChild(li);
    });

    document.getElementById("balance").textContent = "R" + total;
}

function saveData() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

displayExpenses();
