
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");

const addBtn = document.getElementById("addBtn");
const transactionList = document.getElementById("transactionList");

const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");

// Load saved transactions
let transactions = JSON.parse(
    localStorage.getItem("expenseTracker")
) || [];

// Add transaction
function addTransaction() {
    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;

    if (title === "" || amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter a valid name and amount!");
        return;
    }

    const transaction = {
        id: Date.now(),
        title: title,
        amount: amount,
        type: type,
        category: category
    };

    transactions.push(transaction);

    saveTransactions();
    displayTransactions();

    titleInput.value = "";
    amountInput.value = "";
}

// Save transactions
function saveTransactions() {
    localStorage.setItem(
        "expenseTracker",
        JSON.stringify(transactions)
    );
}

// Display transactions
function displayTransactions() {
    transactionList.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach(function (transaction) {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

        const li = document.createElement("li");

        const details = document.createElement("span");
        details.textContent =
            transaction.title + " (" + transaction.category + ")";

        const amount = document.createElement("strong");
        amount.textContent =
            (transaction.type === "income" ? "+" : "-") +
            "₹" + transaction.amount;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function () {
            deleteTransaction(transaction.id);
        });

        li.appendChild(details);
        li.appendChild(amount);
        li.appendChild(deleteBtn);

        transactionList.appendChild(li);
    });

    totalIncome.textContent = "₹" + income;
    totalExpense.textContent = "₹" + expense;
    balance.textContent = "₹" + (income - expense);
}

// Delete transaction
function deleteTransaction(id) {
    transactions = transactions.filter(function (transaction) {
        return transaction.id !== id;
    });

    saveTransactions();
    displayTransactions();
}

// Button event
addBtn.addEventListener("click", addTransaction);

// Initial display
displayTransactions();
