const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateLocalStorage(){
localStorage.setItem("transactions", JSON.stringify(transactions));
}

function removeTransaction(index){
transactions.splice(index,1);
updateLocalStorage();
init();
}

function addTransactionDOM(transaction,index){

const li = document.createElement("li");

li.classList.add(transaction.amount>0 ? "income":"expense");

li.innerHTML = `
${transaction.text} 
<span>₹${transaction.amount}</span>
<button class="delete-btn" onclick="removeTransaction(${index})">x</button>
`;

list.appendChild(li);
}

function updateValues(){

const amounts = transactions.map(t=>t.amount);

const total = amounts.reduce((a,b)=>a+b,0);

const inc = amounts.filter(a=>a>0).reduce((a,b)=>a+b,0);

const exp = amounts.filter(a=>a<0).reduce((a,b)=>a+b,0);

balance.innerText="₹"+total;
income.innerText="₹"+inc;
expense.innerText="₹"+Math.abs(exp);

updateChart(inc,Math.abs(exp));
}

function addTransaction(e){

e.preventDefault();

const transaction={
text:text.value,
amount:Number(amount.value)
};

transactions.push(transaction);

updateLocalStorage();

init();

text.value="";
amount.value="";
}

function init(){

list.innerHTML="";

transactions.forEach(addTransactionDOM);

updateValues();
}

form.addEventListener("submit",addTransaction);

init();

let chart;

function updateChart(incomeValue,expenseValue){

const ctx=document.getElementById("chart").getContext("2d");

if(chart){
chart.destroy();
}

chart=new Chart(ctx,{
type:"pie",
data:{
labels:["Income","Expense"],
datasets:[{
data:[incomeValue,expenseValue]
}]
}
});
}