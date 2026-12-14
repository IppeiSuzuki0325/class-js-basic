const fontSwitcher = document.getElementById('font-switcher');
const fontBtns = document.querySelectorAll('.font-btn');
const previewText = document.getElementById('preview-text');

fontSwitcher.addEventListener('click', (e) => {
  const targetBtn = e.target.closest('.font-btn');

  if (!targetBtn) {
    return;
  }

  for (let i = 0; i < fontBtns.length; i++) {
    fontBtns[i].classList.remove('is-active');
  }
  targetBtn.classList.add('is-active');

  const newSize = targetBtn.getAttribute('data-size');
  previewText.classList.remove('size-small', 'size-medium', 'size-large');
  previewText.classList.add(newSize);
});

const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value;
  if (taskText === '') {
    return;
  }

  taskList.innerHTML += `
    <li class="task-item">
      <span class="task-title">${taskText}</span>
      <button type="button" class="done-btn">完了</button>
    </li>
  `;

  taskInput.value = '';
});

taskList.addEventListener('click', (e) => {
  const doneBtn = e.target.closest('.done-btn');

  if (!doneBtn) {
    return;
  }

  const taskItem = doneBtn.closest('.task-item');
  taskItem.classList.toggle('is-done');

  if (taskItem.classList.contains('is-done')) {
    doneBtn.textContent = '戻す';
  } else {
    doneBtn.textContent = '完了';
  }
});
