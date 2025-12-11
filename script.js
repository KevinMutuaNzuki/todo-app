const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('taskList');
const clearBtn = document.getElementById('clearBtn');
const countDisplay = document.getElementById('count');

function saveTasks() {
  const tasks = [];
  list.querySelectorAll('li').forEach(li => {
    tasks.push({
        text: li.querySelector('.text').textContent,
        time: li.dataset.createdAt,
        done: li.classList.contains('done')
    });
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  const stored = localStorage.getItem('tasks');
  if (!stored) return; // nothing to load

  const tasks = JSON.parse(stored);

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.dataset.createdAt = task.time;

    li.innerHTML = `
        <span class="text">${task.text}</span>
        <span class="time">${task.time}</span>`;
        
  if (task.done) li.classList.add('done');
  
  list.appendChild(li);

  setTimeout(() => {
    li.classList.add('show');
    }, 10);


  const textSpan = li.querySelector('.text');

li.addEventListener('click', () => li.classList.toggle('done'));
li.addEventListener('dblclick', () => {
  li.classList.add('fade');
  setTimeout(() => {
    li.remove();
    updateCount();
    saveTasks();
  }, 500);
});
textSpan.addEventListener('click', (e) => {
  e.stopPropagation();
  const newText = prompt('Edit task:', textSpan.textContent);
  if (newText !== null && newText.trim() !== '') {
    textSpan.textContent = newText.trim();
    saveTasks();
  }
});

updateCount();

});

}


addBtn.addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) return;
    const li = document.createElement('li');
    const time = new Date().toLocaleTimeString();
    li.innerHTML = `
    <span class="text">${text}</span>
    <span class="time">${time}</span>`;

    const textSpan = li.querySelector('.text');

    textSpan.addEventListener('click', (e) => {
        e.stopPropagation();
        const newText = prompt('Edit task:', textSpan.textContent);
        if (newText !== null && newText.trim() !== '') {
        textSpan.textContent = newText.trim();
        saveTasks();
        }
    });


    li.dataset.createdAt = time;

    li.addEventListener('click', () => {
        li.classList.toggle('done');
    });

    li.addEventListener('dblclick', () => {
        li.classList.add('fade');
        setTimeout(() => {
            li.remove();
            updateCount();
            saveTasks();
        }, 500);
    });

    list.appendChild(li);

    setTimeout(() => {
        li.classList.add('show');
        saveTasks();
    }, 10);

    input.value = '';
    input.focus();
    updateCount();
});

clearBtn.addEventListener('click', () => {
  const doneItems = document.querySelectorAll('li.done');
  doneItems.forEach(item => {
    item.classList.add('fade');
    setTimeout(() => {
    item.remove();
    updateCount();
    saveTasks();
    }, 500);
    });
});

function updateCount() {
  const total = document.querySelectorAll('#taskList li').length;
  countDisplay.textContent = total;
}

input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addBtn.click();
  }
});

window.addEventListener('DOMContentLoaded', () => {
  loadTasks();
});

