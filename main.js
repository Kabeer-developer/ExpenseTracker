
const Balance = document.getElementById("balance");
const Description = document.getElementById("description");
const Amount = document.getElementById("amount");
const Type = document.getElementById("type");
const AddBtn = document.getElementById("addBtn");

const filters = document.querySelectorAll(".filters button");

const list = document.getElementById("list");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let currentFliter = "all";

function save() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}    
function addTransaction() {
     const text = Description.value.trim();
    const amount = Number(Amount.value.trim());
    const type = Type.value;

    if(!text || !amount || amount <= 0) return;

    transactions.push({id : Date.now(), text, amount,type});

    save();
    render();
    clearInputs();
}    
   


function clearInputs() {
    Description.value = "";
    Amount.value = "";
    Type.value = "income";
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    save();
    render();
}

function calculateBalance() {
    const balance = transactions.reduce((acc,t) => {
        return t.type === "income" ? acc + t.amount : acc - t.amount;
    },0);

    Balance.textContent = `Balance: ${balance}`;
}

function render() {
    list.innerHTML = "";

    const filtered = currentFliter === "all" ? transactions : transactions.filter(t => t.type === currentFliter);

    filtered.forEach( t => {
        const li = document.createElement("li");

        li.innerHTML = `<span> ${t.text} (${t.type})</span> 
                        <span>
                             ₹${t.amount}
                            <button class="delete" onclick="deleteTransaction(${t.id})">x</button>
                        </span>`
                
        list.appendChild(li);
    })

    calculateBalance();
}

filters.forEach( button =>{ button.addEventListener("click", () => {
    filters.forEach( btn => btn.classList.remove("active"));
    button.classList.add("active");
    currentFliter = button.dataset.filter;;
    render();
  })
 });

AddBtn.addEventListener("click", addTransaction);
render();