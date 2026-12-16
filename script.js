// 1. TO-DO LIST MANAGER
const tasks = [];

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const todoMessage = document.getElementById("todoMessage");

function displayTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    const taskText = document.createElement("span");
    taskText.textContent = task;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.type = "button";
    deleteButton.addEventListener("click", () => {
      tasks.splice(index, 1);
      displayTasks();
    });

    li.append(taskText, deleteButton);
    taskList.appendChild(li);
  });
}

document.getElementById("addTaskBtn").addEventListener("click", () => {
  const task = taskInput.value.trim();
  if (task === "") {
    todoMessage.textContent = "Please enter a task.";
    return;
  }

  tasks.push(task);
  taskInput.value = "";
  todoMessage.textContent = "";
  displayTasks();
  taskInput.focus();
});

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") document.getElementById("addTaskBtn").click();
});

document.getElementById("clearTasksBtn").addEventListener("click", () => {
  tasks.length = 0;
  displayTasks();
  todoMessage.textContent = "All tasks cleared.";
});


// 2. STUDENT MARKS CALCULATOR
const marks = [];
const markInput = document.getElementById("markInput");
const marksMessage = document.getElementById("marksMessage");
const marksResults = document.getElementById("marksResults");

document.getElementById("addMarkBtn").addEventListener("click", () => {
  const value = markInput.value.trim();
  const mark = Number(value);

  if (value === "" || !Number.isFinite(mark) || mark < 0 || mark > 100) {
    marksMessage.textContent = "Enter a valid mark between 0 and 100.";
    return;
  }

  marks.push(mark);
  markInput.value = "";
  marksMessage.textContent = `Added ${mark}. Marks: ${marks.join(", ")}`;
  markInput.focus();
});

markInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") document.getElementById("addMarkBtn").click();
});

document.getElementById("calculateBtn").addEventListener("click", () => {
  if (marks.length === 0) {
    marksMessage.textContent = "Please add at least one mark first.";
    return;
  }

  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const average = total / marks.length;
  const highest = Math.max(...marks);
  const lowest = Math.min(...marks);

  marksResults.innerHTML = `
    <p><strong>Total Marks:</strong> ${total}</p>
    <p><strong>Average Marks:</strong> ${average.toFixed(2)}</p>
    <p><strong>Highest Mark:</strong> ${highest}</p>
    <p><strong>Lowest Mark:</strong> ${lowest}</p>
  `;
  marksMessage.textContent = `Marks entered: ${marks.join(", ")}`;
});

document.getElementById("resetMarksBtn").addEventListener("click", () => {
  marks.length = 0;
  markInput.value = "";
  marksMessage.textContent = "";
  marksResults.innerHTML = "<p>Add marks and click Calculate to see the results.</p>";
});


// 3. SEARCH IN AN ARRAY
const searchArray = ["Audi", "BMW", "Mercedes", "Tata", "Honda", "Toyota"];
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

document.getElementById("searchArrayText").textContent = searchArray.join(", ");

function searchItems() {
  const searchValue = searchInput.value.trim().toLowerCase();

  if (searchValue === "") {
    searchResults.textContent = "Please enter a value to search.";
    return;
  }

  const foundItems = searchArray.filter(item =>
    item.toLowerCase().includes(searchValue)
  );

  if (foundItems.length > 0) {
    searchResults.innerHTML = "";
    foundItems.forEach(item => {
      const result = document.createElement("span");
      result.className = "match";
      result.textContent = item;
      searchResults.appendChild(result);
    });
  } else {
    searchResults.textContent = "No matches found.";
  }
}

document.getElementById("searchBtn").addEventListener("click", searchItems);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") searchItems();
});


// 4. FILTER EVEN AND ODD NUMBERS
const numbers = [];
const numberInput = document.getElementById("numberInput");
const numberMessage = document.getElementById("numberMessage");

function showNumberArray(elementId, values) {
  const container = document.getElementById(elementId);
  container.innerHTML = "";

  if (values.length === 0) {
    container.textContent = "No numbers to display.";
    return;
  }

  values.forEach(number => {
    const chip = document.createElement("span");
    chip.className = "number-chip";
    chip.textContent = number;
    container.appendChild(chip);
  });
}

function displayOriginalNumbers() {
  showNumberArray("originalNumbers", numbers);
}

function addNumber() {
  const value = numberInput.value.trim();
  const number = Number(value);

  if (value === "" || !Number.isInteger(number)) {
    numberMessage.textContent = "Please enter a valid whole number.";
    return;
  }

  numbers.push(number);
  numberInput.value = "";
  numberMessage.textContent = "";
  displayOriginalNumbers();
  numberInput.focus();
}

document.getElementById("addNumberBtn").addEventListener("click", addNumber);
numberInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addNumber();
});

document.getElementById("showEvenBtn").addEventListener("click", () => {
  const evenNumbers = numbers.filter(number => number % 2 === 0);
  showNumberArray("evenNumbers", evenNumbers);
});

document.getElementById("showOddBtn").addEventListener("click", () => {
  const oddNumbers = numbers.filter(number => number % 2 !== 0);
  showNumberArray("oddNumbers", oddNumbers);
});

document.getElementById("clearNumbersBtn").addEventListener("click", () => {
  numbers.length = 0;
  displayOriginalNumbers();
  document.getElementById("evenNumbers").textContent = "Click \"Show Even\" to display.";
  document.getElementById("oddNumbers").textContent = "Click \"Show Odd\" to display.";
  numberInput.value = "";
  numberMessage.textContent = "Numbers cleared.";
});


// 5. SORT NAMES ALPHABETICALLY
const names = ["Gaurav", "Kajal", "Maithili", "Anushka", "Vishwas"];
const initialNames = [...names];
const nameInput = document.getElementById("nameInput");
const namesList = document.getElementById("namesList");
const namesMessage = document.getElementById("namesMessage");

function displayNames() {
  namesList.innerHTML = "";

  if (names.length === 0) {
    namesList.textContent = "No names added yet.";
    return;
  }

  names.forEach(name => {
    const row = document.createElement("div");
    row.className = "name-row";
    row.textContent = name;
    namesList.appendChild(row);
  });
}

document.getElementById("addNameBtn").addEventListener("click", () => {
  const name = nameInput.value.trim();

  if (name === "") {
    namesMessage.textContent = "Please enter a name.";
    return;
  }

  names.push(name);
  nameInput.value = "";
  namesMessage.textContent = "";
  displayNames();
  nameInput.focus();
});

nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") document.getElementById("addNameBtn").click();
});

document.getElementById("sortNamesBtn").addEventListener("click", () => {
  names.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
  namesMessage.textContent = "Names sorted alphabetically.";
  displayNames();
});

document.getElementById("resetNamesBtn").addEventListener("click", () => {
  names.length = 0;
  names.push(...initialNames);
  nameInput.value = "";
  namesMessage.textContent = "Names reset to the original list.";
  displayNames();
});

// Show the initial names when the page loads.
displayTasks();
displayOriginalNumbers();
displayNames();
