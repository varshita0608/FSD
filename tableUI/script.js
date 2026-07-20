const books = [
    { name: "The Great Gatsby", price: 750.00 },
    { name: "1984 - George Orwell", price: 620.50 },
    { name: "To Kill a Mockingbird", price: 720.00 },
    { name: "The Catcher in the Rye", price: 210.00 },
    { name: "Pride and Prejudice", price: 520.00 },
    { name: "The silent patient", price: 450.00 },
    { name: "Moby-Dick", price: 400.00 },
    { name: "A Good Girl's Guide to Murder", price: 370.00 },
    { name: "The Alchemist", price: 140.00 },
    { name: "Cujo", price: 960.00 }
];
const tbody = document.querySelector("#book-table tbody");
const totalBillSpan = document.getElementById("total-bill");
const billContainer = document.getElementById("bill-container");
const submitBtn = document.getElementById("submit-btn");

// Initial render
function renderTable() {
    tbody.innerHTML = "";
    books.forEach((book, index) => {
        const tr = document.createElement("tr");
        
        // FIXED: Changed ₹{...} to ${...} for JavaScript to process variables correctly
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${book.name}</td>
            <td class="price">₹${book.price.toFixed(2)}</td>
            <td>
                <label class="custom-checkbox">
                    <input type="checkbox" class="purchase-checkbox" data-index="${index}">
                    <span class="checkmark"></span>
                </label>
            </td>
            <td>
                <input type="number" class="quantity-input" data-index="${index}" min="1" value="1" disabled>
            </td>
            <td class="row-value">₹0.00</td>
        `;
        
        tbody.appendChild(tr);
    });

    // Add event listeners for interactivity
    const checkboxes = document.querySelectorAll(".purchase-checkbox");
    checkboxes.forEach(cb => {
        cb.addEventListener("change", handleCheckboxChange);
    });

    const quantityInputs = document.querySelectorAll(".quantity-input");
    quantityInputs.forEach(input => {
        input.addEventListener("input", handleQuantityChange);
    });
}

function handleCheckboxChange(e){
    const index = e.target.dataset.index;
    const row = e.target.closest("tr");
    const quantityInput = row.querySelector(".quantity-input");
    const valueCell = row.querySelector(".row-value");
    
    if (e.target.checked) {
        quantityInput.disabled = false;
        updateRowValue(row, index);
        row.classList.add("selected-row");
    } else {
        quantityInput.disabled = true;
        quantityInput.value = 1;
        valueCell.textContent = "₹0.00";
        row.classList.remove("selected-row");
    }
    
    billContainer.classList.add("hidden");
    billContainer.classList.remove("pop");
}

function handleQuantityChange(e) {
    const index = e.target.dataset.index;
    const row = e.target.closest("tr");
    
    if (e.target.value < 1 && e.target.value !== "") {
        e.target.value = 1;
    }
    
    updateRowValue(row, index);
    
    billContainer.classList.add("hidden");
    billContainer.classList.remove("pop");
}

function updateRowValue(row, index) {
    const quantityInput = row.querySelector(".quantity-input");
    const quantity = parseInt(quantityInput.value) || 0;
    const price = books[index].price;
    const valueCell = row.querySelector(".row-value");
    
    const value = quantity * price;
    // FIXED: Changed currency symbol from $ to ₹ to match initialization
    valueCell.textContent = `₹${value.toFixed(2)}`;
}

// Calculate and show total bill
submitBtn.addEventListener("click", () => {
    const checkboxes = document.querySelectorAll(".purchase-checkbox:checked");
    let total = 0;
    
    checkboxes.forEach(cb => {
        const index = cb.dataset.index;
        const row = cb.closest("tr");
        const quantity = parseInt(row.querySelector(".quantity-input").value) || 0;
        total += quantity * books[index].price;
    });
    
    // FIXED: Changed currency symbol from $ to ₹
    totalBillSpan.textContent = `₹${total.toFixed(2)}`;
    billContainer.classList.remove("hidden");
    
    void billContainer.offsetWidth; 
    billContainer.classList.add("pop");
});

renderTable();
