let desc = document.querySelector(".desc");
let amount = document.querySelector(".amount");
let category = document.querySelector(".category");
let type = document.querySelector(".type");

let addBtn = document.querySelector(".addBtn");

let transactionList = document.querySelector(".transactionList");

addBtn.addEventListener("click", function () {

    let description = desc.value.trim();
    let money = amount.value.trim();
    let selectedCategory = category.value;
    let transactionType = type.value;

    if (
        description === "" ||
        money === "" ||
        selectedCategory === "" ||
        transactionType === ""
    ) {
        alert("Please fill all the fields!");
        return;
    }

    let row = `
        <tr>
            <td>${description}</td>
            <td>₹${money}</td>
            <td>${selectedCategory}</td>
            <td>${transactionType}</td>
        </tr>
    `;

    transactionList.innerHTML += row;

    desc.value = "";
    amount.value = "";
    category.selectedIndex = 0;
    type.selectedIndex = 0;
});