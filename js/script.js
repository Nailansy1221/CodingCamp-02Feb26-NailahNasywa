const taskInput = document.querySelector('input[type="text"]');
const dateInput = document.querySelector('input[type="date"]');
const addBtn = document.querySelector('.btn-add');
const deleteAllBtn = document.querySelector('.btn-delete');
const filterSelect = document.querySelector('select');
const tbody = document.querySelector('tbody');

let tasks = [];

function renderTasks(filter = 'Semua') {
    tbody.innerHTML = '';
    let filteredTasks = tasks;
    if (filter !== 'Semua') {
        filteredTasks = tasks.filter(t => t.status === filter);
    }
    
    if (filteredTasks.length === 0) {
        tbody.innerHTML = `
        <tr>
        <td colspan="4" class="empty">Tidak ada tugas</td>
        </tr>`;
        return;
    }
    
    filteredTasks.forEach((task, index) => {
        tbody.innerHTML += `
        <tr>
        <td>${task.name}</td>
        <td>${task.date}</td>
        <td>${task.status}</td>
        <td>
        
        <button onclick="toggleStatus(${index})">✔</button>
        <button onclick="deleteTask(${index})">🗑</button>
        </td>
        </tr>`; });
    }
    
    addBtn.addEventListener('click', () => {
        if (taskInput.value === '' || dateInput.value === '') {
            alert('Isi tugas dan tanggal!');
            return;
        }
        
        const today = new Date().toISOString().split('T')[0];
        let status = dateInput.value < today ? 'Sudah Deadline' : 'Proses';
        
        tasks.push({
            name: taskInput.value,
            date: dateInput.value,
            status: status 
        });
        
        taskInput.value = '';
        dateInput.value = '';
        renderTasks(filterSelect.value);
        });
        
        window.toggleStatus = function (index) {
            tasks[index].status = 'Selesai';
            renderTasks(filterSelect.value);
        };
        
        window.deleteTask = function (index) {
            tasks.splice(index, 1);
            renderTasks(filterSelect.value);
        };
        
        deleteAllBtn.addEventListener('click', () => {
            if (confirm('Hapus semua tugas?')) {
                tasks = [];
                renderTasks();
            }
        });
        
        filterSelect.addEventListener('change', () => {
            renderTasks(filterSelect.value);
        });
        
        renderTasks();