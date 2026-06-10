function calculateBonus() {

    let employeeName = document.getElementById("employeeName").value;
    let salary = Number(document.getElementById("salary").value);

    let bonus = 0;

    if (salary > 30000) {
        bonus = 5000;
    }
    else if (salary > 20000) {
        bonus = 3000;
    }
    else {
        bonus = 1000;
    }

    let finalSalary = salary + bonus;

    document.getElementById("result").innerText =
        "Employee: " + employeeName +
        " | Bonus: ₹" + bonus +
        " | Final Salary: ₹" + finalSalary;
}