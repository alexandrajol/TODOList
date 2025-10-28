/* Elements */
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskForm = document.getElementById('taskForm');

// State
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Save to localStorage
function saveTasks(){
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Create single task element
function createTaskElement(task, idx){
  const li = document.createElement('li');
  li.className = 'task-item' + (task.temp ? ' fade-in' : '');

  const left = document.createElement('div');
  left.className = 'task-left';

  const text = document.createElement('div');
  text.className = 'task-text';
  text.textContent = task.text;

  // If newly created, apply typewriter effect
  if(task.temp){
    text.classList.add('typingCursor');
    // reveal letters
    text.textContent = '';
    const letters = task.text.split('');
    letters.forEach((ch,i)=>{
      setTimeout(()=>{
        text.textContent += ch;
        // remove cursor at end
        if(i===letters.length-1) text.classList.remove('typingCursor');
      }, 20*i);
    });
  }

  left.appendChild(text);

  // actions
  const actions = document.createElement('div');
  actions.className = 'task-actions';

  const doneBtn = document.createElement('button');
  doneBtn.className = 'btn-icon btn-check';
  doneBtn.setAttribute('aria-label','Mark done');
  doneBtn.innerHTML = '✔';

  const delBtn = document.createElement('button');
  delBtn.className = 'btn-icon btn-delete';
  delBtn.setAttribute('aria-label','Delete task');
  delBtn.innerHTML = '✖';

  actions.appendChild(doneBtn);
  actions.appendChild(delBtn);

  li.appendChild(left);
  li.appendChild(actions);

  if(task.done) li.classList.add('done');

  // Event: toggle done
  doneBtn.addEventListener('click', ()=>{
    tasks[idx].done = !tasks[idx].done;
    saveTasks();
    renderTasks();
  });

  // Event: delete
  delBtn.addEventListener('click', ()=>{
    li.style.opacity = '0';
    li.style.transform = 'translateX(10px)';
    setTimeout(()=>{
      tasks.splice(idx,1);
      saveTasks();
      renderTasks();
    },240);
  });

  return li;
}

// Render all tasks
function renderTasks(){
  taskList.innerHTML = '';
  tasks.forEach((t,i)=>{
    taskList.appendChild(createTaskElement(t,i));
  });
}

// Add new task
function addTask(text){
  const clean = text.trim();
  if(!clean) return;
  // push a temp object so we can animate typing
  tasks.push({text: clean, done:false, temp:true});
  saveTasks();
  renderTasks();
  // remove temp flag after animation
  setTimeout(()=>{
    const last = tasks.length-1;
    if(tasks[last] && tasks[last].temp) delete tasks[last].temp;
    saveTasks();
    renderTasks();
  }, Math.max(300, clean.length*25));
}

// Handlers
taskForm.addEventListener('submit',(e)=>{
  e.preventDefault();
  addTask(taskInput.value);
  taskInput.value = '';
  taskInput.focus();
});

// Load initially
renderTasks();

// Expose for debugging (optional)
window._TODO = {get tasks(){return tasks}};
