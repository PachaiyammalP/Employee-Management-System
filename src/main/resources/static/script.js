const API_URL = "http://localhost:8080/api/employees";

// Load Employees
async function loadEmployees() {
    const response = await fetch(API_URL);
    const employees = await response.json();

    const employeeList = document.getElementById("employeeList");
    employeeList.innerHTML = "";

    employees.forEach(employee => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.email}</td>
            <td>${employee.department}</td>
            <td>${employee.salary}</td>
            <td>
                <button class="update-btn">Update</button>
                <button class="delete-btn">Delete</button>
            </td>
        `;

        row.querySelector(".update-btn").addEventListener("click", () => {
            updateEmployee(employee);
        });

        row.querySelector(".delete-btn").addEventListener("click", () => {
            deleteEmployee(employee.id);
        });

        employeeList.appendChild(row);
    });
}

// Add Employee
document.getElementById("employeeForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const employee = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        salary: Number(document.getElementById("salary").value)
    };

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    });

    if (response.ok) {
        alert("Employee Added Successfully!");
        document.getElementById("employeeForm").reset();
        loadEmployees();
    } else {
        alert("Error adding employee!");
    }
});

// Update Employee
async function updateEmployee(employee) {
    const name = prompt("Enter Name:", employee.name);
    if (name === null) return;

    const email = prompt("Enter Email:", employee.email);
    if (email === null) return;

    const department = prompt("Enter Department:", employee.department);
    if (department === null) return;

    const salary = prompt("Enter Salary:", employee.salary);
    if (salary === null) return;

    const updatedEmployee = {
        name: name,
        email: email,
        department: department,
        salary: Number(salary)
    };

    const response = await fetch(`${API_URL}/${employee.id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedEmployee)
    });

    if (response.ok) {
        alert("Employee Updated Successfully!");
        loadEmployees();
    } else {
        alert("Error updating employee!");
    }
}

// Delete Employee
async function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) {
        return;
    }

    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (response.ok) {
        alert("Employee Deleted Successfully!");
        loadEmployees();
    } else {
        alert("Error deleting employee!");
    }
}

// Load employees when page opens
loadEmployees();