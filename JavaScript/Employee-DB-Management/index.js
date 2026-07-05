
;(async () => {

    const data = await fetch('./data.json')
    const res = await data.json()

    let employees = res;
    let selectedEmployeeId = employees[0].id
    let selectedEmployee = employees[0]

    const employeeList = document.querySelector('.employee__names__list')
    const employeeInfo = document.querySelector('.employee__single__info')

    const createEmployee = document.querySelector('.createEmployee')
    const addEmployeeModal = document.querySelector('.addEmployee')
    const addEmployeeForm = document.querySelector('.addEmployee__create')

    createEmployee.addEventListener("click", () => {
        addEmployeeModal.style.display = "flex"
    })

    addEmployeeModal.addEventListener('click', (e) => {
        if (e.target.className === "addEmployee") {
            addEmployeeModal.style.display = "none"
        }
    })

    const dobInput = document.querySelector('.addEmployee_create--dob')
    dobInput.max = `${new Date().getFullYear() - 18}-${new Date().toISOString().slice(5, 10)}`

    addEmployeeForm.addEventListener("submit", (e) => {
        e.preventDefault()

        const formData = new FormData(addEmployeeForm)

        const values = [...formData.entries()]

        let empData = {}
        values.forEach((val) => {
            empData[val[0]] = val[1]
        })


        empData.id = employees[employees.length - 1].id + 1

        empData.age = new Date().getFullYear() - parseInt(empData.dob.slice(0, 4), 10)

        empData.imageUrl = empData.imageUrl || "https://cdn-icons-png.flaticon.com/512/0/93.png"

        employees.push(empData)

        renderEmployees()

        addEmployeeForm.reset()

        addEmployeeModal.style.display = "none"
    })




    employeeList.addEventListener("click", (e) => {
        if (e.target.tagName === "SPAN" && selectedEmployeeId !== e.target.id) {
            selectedEmployeeId = e.target.id
            renderEmployees()
            renderSingleEmployee()
        }

        if (e.target.tagName === "I") {
            employees = employees.filter(
                (emp) => String(emp.id) !== e.target.parentNode.id
            )

            if (String(selectedEmployeeId) === e.target.parentNode.id){
                selectedEmployeeId = employees[0]?.id || -1
                selectedEmployee = employees[0] || {}
                renderSingleEmployee()
            }
            renderEmployees()
        }
    })


    const renderEmployees = () => {

        employeeList.innerHTML = ""

        employees.forEach(emp => {
            const employee = document.createElement('span')
            employee.classList.add('employee__names--items')


            if (parseInt(selectedEmployeeId, 10) === emp.id) {
                employee.classList.add('selected')
                selectedEmployee = emp
            }


            employee.setAttribute('id', emp.id)
            employee.innerHTML = `${emp.firstName} ${emp.lastName} <i class="employeeDelete">✕</i> `


            employeeList.append(employee)

        });

    }


    const renderSingleEmployee = () => {

        if (selectedEmployeeId === -1) {
            employeeInfo.innerHTML = ''
            return
        }

        employeeInfo.innerHTML = `
        <div class="employee__single__card">
            <img class="employee__single__img" src="${selectedEmployee.imageUrl}" alt="${selectedEmployee.firstName}"/>
            <h2 class="employee__single__name">
                ${selectedEmployee.firstName} ${selectedEmployee.lastName}
                <span class="employee__single__age">(${selectedEmployee.age})</span>
            </h2>
            
            <div class="employee__single__details">
                <div class="detail-item">
                    <span class="detail-label">Email</span>
                    <span class="detail-value">${selectedEmployee.email}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Mobile</span>
                    <span class="detail-value">${selectedEmployee.contactNumber}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Date of Birth</span>
                    <span class="detail-value">${selectedEmployee.dob}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Salary</span>
                    <span class="detail-value">$${Number(selectedEmployee.salary).toLocaleString()}</span>
                </div>
                <div class="detail-item full-width">
                    <span class="detail-label">Address</span>
                    <span class="detail-value">${selectedEmployee.address}</span>
                </div>
            </div>
        </div>
        `
    }

    if (selectedEmployee) renderSingleEmployee()
    renderEmployees()
})()