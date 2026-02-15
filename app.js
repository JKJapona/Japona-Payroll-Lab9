// Inputs
const empName = document.getElementById('empName');
const hoursWorked = document.getElementById('hours');
const hourlyRate = document.getElementById('rate');
const taxInput = document.getElementById('tax');
const otherDeductions = document.getElementById('otherDed');

const submitBtn = document.querySelector('#submitBtn');
const resetBtn = document.querySelector('#resetBtn');
const clearAllBtn = document.querySelector('#clearAllBtn');

// Outputs
const payrollTbody = document.getElementById('payrollTbody');
const sumEmployees = document.getElementById('sumEmployees');
const sumGross = document.getElementById('sumGross');
const sumDeductions = document.getElementById('sumDed');
const sumNet = document.getElementById('sumNet');

let totalEmployeesCount = 0;
let totalGrossValue = 0;
let totalDeductionsValue = 0;
let totalNetValue = 0;

let editRow = null;

submitBtn.addEventListener('click', (event) => {
    event.preventDefault();

    let name = empName.value;
    let hours = parseFloat(hoursWorked.value);
    let rate = parseFloat(hourlyRate.value);
    let taxPercent = parseFloat(taxInput.value) || 0;
    let deductions = parseFloat(otherDeductions.value) || 0;

    if (!name || isNaN(hours) || isNaN(rate)) return;

    // Calculations
    const grossPay = hours * rate;
    const taxAmount = grossPay * (taxPercent / 100);
    const totalDed = taxAmount + deductions;
    const netPay = grossPay - totalDed;

    if (editRow) {
        const oldGross = parseFloat(editRow.cells[4].textContent.replace('₱', ''));
        const oldTax = parseFloat(editRow.cells[5].textContent.replace('₱', ''));
        const oldOther = parseFloat(editRow.cells[6].textContent.replace('₱', ''));
        const oldNet = parseFloat(editRow.cells[7].textContent.replace('₱', ''));

        totalGrossValue -= oldGross;
        totalDeductionsValue -= (oldTax + oldOther);
        totalNetValue -= oldNet;

        editRow.cells[1].textContent = name;
        editRow.cells[2].textContent = hours;
        editRow.cells[3].textContent = `₱${rate.toFixed(2)}`;
        editRow.cells[4].textContent = `₱${grossPay.toFixed(2)}`;
        editRow.cells[5].textContent = `₱${taxAmount.toFixed(2)}`;
        editRow.cells[6].textContent = `₱${deductions.toFixed(2)}`;
        editRow.cells[7].innerHTML = `<strong>₱${netPay.toFixed(2)}</strong>`;
        
        editRow.cells[8].innerHTML = `
            <button type="button" onclick="loadEdit(this)">Edit</button>
            <button type="button" class="secondary" onclick="deleteRow(this, ${grossPay}, ${totalDed}, ${netPay})">Delete</button>
        `;

        editRow = null;
        submitBtn.textContent = "Add Employee";
    } else {
        totalEmployeesCount++;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${totalEmployeesCount}</td>
            <td>${name}</td>
            <td>${hours}</td>
            <td>₱${rate.toFixed(2)}</td>
            <td>₱${grossPay.toFixed(2)}</td>
            <td>₱${taxAmount.toFixed(2)}</td>
            <td>₱${deductions.toFixed(2)}</td>
            <td><strong>₱${netPay.toFixed(2)}</strong></td>
            <td>
                <button type="button" onclick="loadEdit(this)">Edit</button>
                <button type="button" class="secondary" onclick="deleteRow(this, ${grossPay}, ${totalDed}, ${netPay})">Delete</button>
            </td>
        `;
        payrollTbody.appendChild(row);
    }

    totalGrossValue += grossPay;
    totalDeductionsValue += totalDed;
    totalNetValue += netPay;

    updateSummaryUI();
    clearInputs();
});

function loadEdit(button) {
    editRow = button.parentElement.parentElement;
    
    empName.value = editRow.cells[1].textContent;
    hoursWorked.value = editRow.cells[2].textContent;
    hourlyRate.value = editRow.cells[3].textContent.replace('₱', '');
    otherDeductions.value = editRow.cells[6].textContent.replace('₱', '');
    
    submitBtn.textContent = "Update Employee";
}

function deleteRow(button, gross, ded, net) {
    totalEmployeesCount--;
    totalGrossValue -= gross;
    totalDeductionsValue -= ded;
    totalNetValue -= net;

    button.parentElement.parentElement.remove();
    updateSummaryUI();
    
    if (editRow) {
        editRow = null;
        submitBtn.textContent = "Add Employee";
    }
}

function updateSummaryUI() {
    sumEmployees.textContent = totalEmployeesCount;
    sumGross.textContent = `₱${totalGrossValue.toFixed(2)}`;
    sumDeductions.textContent = `₱${totalDeductionsValue.toFixed(2)}`;
    sumNet.textContent = `₱${totalNetValue.toFixed(2)}`;
}

function clearInputs() {
    empName.value = '';
    hoursWorked.value = '';
    hourlyRate.value = '';
    taxInput.value = '10';
    otherDeductions.value = '0';
    editRow = null;
    submitBtn.textContent = "Add Employee";
}

resetBtn.addEventListener('click', clearInputs);

clearAllBtn.addEventListener('click', () => {
    payrollTbody.innerHTML = '';
    totalEmployeesCount = 0;
    totalGrossValue = 0;
    totalDeductionsValue = 0;
    totalNetValue = 0;
    editRow = null;
    submitBtn.textContent = "Add Employee";
    updateSummaryUI();
});