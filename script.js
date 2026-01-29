let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const save = () => localStorage.setItem("tasks", JSON.stringify(tasks));

function addTask() {
    if (!taskName.value) return alert("Task Name required");
    tasks.push({
        taskName: taskName.value,
        account: account.value,
        requestedBy: requestedBy.value,
        description: description.value,
        orderNo: orderNo.value,
        valueSell: valueSell.value,
        assignedTo: assignedTo.value,
        startDate: startDate.value,
        dueDate: dueDate.value,
        priority: priority.value,
        status: status.value,
        completionDate: status.value === "Completed" ? new Date().toISOString().split("T")[0] : "",
        notes: notes.value
    });
    save(); render();
}

function render() {
    let tbody = taskTable.innerHTML = "";
    let search = searchInput.value.toLowerCase();
    let sf = statusFilter.value;
    let pf = priorityFilter.value;

    let filtered = tasks.filter(t =>
        (!search || Object.values(t).join(" ").toLowerCase().includes(search)) &&
        (!sf || t.status === sf) &&
        (!pf || t.priority === pf)
    );

    filtered.forEach((t,i)=>{
        tbody.innerHTML += `
        <tr>
            <td>${t.taskName}</td>
            <td>${t.account}</td>
            <td>${t.assignedTo}</td>
            <td>${t.priority}</td>
            <td>${t.status}</td>
            <td>${t.dueDate}</td>
            <td>
                <button onclick="editTask(${i})">✏️</button>
                <button onclick="delTask(${i})">❌</button>
            </td>
        </tr>`;
    });

    totalCount.textContent = tasks.length;
    pendingCount.textContent = tasks.filter(t=>t.status=="Pending").length;
    progressCount.textContent = tasks.filter(t=>t.status=="In Progress").length;
    completedCount.textContent = tasks.filter(t=>t.status=="Completed").length;
}

function editTask(i) {
    let t = tasks[i];
    taskName.value=t.taskName; account.value=t.account;
    requestedBy.value=t.requestedBy; description.value=t.description;
    orderNo.value=t.orderNo; valueSell.value=t.valueSell;
    assignedTo.value=t.assignedTo; startDate.value=t.startDate;
    dueDate.value=t.dueDate; priority.value=t.priority;
    status.value=t.status; notes.value=t.notes;
    delTask(i,false);
}

function delTask(i,confirmDel=true){
    if(confirmDel && !confirm("Delete task?")) return;
    tasks.splice(i,1); save(); render();
}

function exportCSV() {
    let csv = "Task,Account,Assigned,Priority,Status,Due\n";
    tasks.forEach(t=>{
        csv += `${t.taskName},${t.account},${t.assignedTo},${t.priority},${t.status},${t.dueDate}\n`;
    });
    let blob = new Blob([csv],{type:"text/csv"});
    let a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download="tasks.csv"; a.click();
}

["searchInput","statusFilter","priorityFilter"].forEach(id=>{
    document.getElementById(id).addEventListener("input",render);
});

render();
