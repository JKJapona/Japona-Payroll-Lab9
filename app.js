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

submitBtn.addEventListener('click', (event) => {
    event.preventDefault();

    let name = empName.value;
    let hours = parseFloat(hoursWorked.value);
    let rate = parseFloat(hourlyRate.value);
    let taxPercent = parseFloat(taxInput.value);
    let deductions = parseFloat(otherDeductions.value);

    if (!name || isNaN(hours) || isNaN(rate)) {
        return;
    }

    // Calculations
    const grossPay = hours * rate;
    const taxAmount = grossPay * (taxPercent / 100);
    const totalDed = taxAmount + deductions;
    const netPay = grossPay - totalDed;

    totalEmployeesCount++;
    totalGrossValue += grossPay;
    totalDeductionsValue += totalDed;
    totalNetValue += netPay;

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
        <td><button type="button" class="secondary" onclick="deleteRow(this, ${grossPay}, ${totalDed}, ${netPay})">Delete</button></td>
    `;
    payrollTbody.appendChild(row);

    updateSummaryUI();
    clearInputs();
});

resetBtn.addEventListener('click', clearInputs);

clearAllBtn.addEventListener('click', () => {
    payrollTbody.innerHTML = '';
    totalEmployeesCount = 0;
    totalGrossValue = 0;
    totalDeductionsValue = 0;
    totalNetValue = 0;
    updateSummaryUI();
});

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
}

function deleteRow(button, gross, ded, net) {
    totalEmployeesCount--;
    totalGrossValue -= gross;
    totalDeductionsValue -= ded;
    totalNetValue -= net;

    button.parentElement.parentElement.remove();
    updateSummaryUI();
}