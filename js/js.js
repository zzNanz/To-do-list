let data_label = document.querySelector("#data-atual");
let data = new Date();
let btn_add = document.querySelector("#btn-adicionar");
let list_tasks = document.querySelector("#lista-tarefas");
let tarefas = JSON.parse(localStorage.getItem("Tarefas")) || [];

renderTasks();

//Coloca data
data_label.innerHTML = data.toLocaleDateString('pt-BR', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long' 
});

//Eventos
btn_add.addEventListener("click", addTask);

function renderTasks(){
    list_tasks.innerHTML = "";
    tarefas.forEach((item, index) => {
        let new_task = document.createElement("li");
        new_task.innerHTML = `
            <span>${item.text}</span>
            <button onclick="removeTask(${index})">Apagar</button>
        `;

        list_tasks.appendChild(new_task);
    })
}

function addTask() {
  let input = document.querySelector("#input-tarefa");
  let task = input.value;

  if (task == "") {
    alert("Tarefa não adcionada: " + task);
    return;
  }

  let new_task = {
    text: input.value,
    completed: false,
  };

  tarefas.push(new_task);
  localStorage.setItem("Tarefas", JSON.stringify(tarefas));
  renderTasks();
  input.value = "";
}

function removeTask(index){
    tarefas.splice(index, 1);
    localStorage.setItem("Tarefas", JSON.stringify(tarefas));
    renderTasks();
}
