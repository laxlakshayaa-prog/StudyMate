
const taskForm = document.getElementById("taskForm");
const taskNameInput = document.getElementById("taskName");
const subjectInput = document.getElementById("subject");
const taskDateInput = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
}

function displayTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML =
            '<p class="empty-message">No study tasks added yet.</p>';
    }

    tasks.forEach(function (task) {
        const taskItem = document.createElement("div");
        taskItem.className = "task-item";

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        const taskDetails = document.createElement("div");
        taskDetails.className = "task-details";

        const taskTitle = document.createElement("p");
        taskTitle.className = "task-name";
        taskTitle.textContent = task.name;

        const taskInfo = document.createElement("p");
        taskInfo.className = "task-info";
        taskInfo.textContent = task.subject + " | " + task.date;

        taskDetails.appendChild(taskTitle);
        taskDetails.appendChild(taskInfo);

        const taskActions = document.createElement("div");
        taskActions.className = "task-actions";

        const completeButton = document.createElement("button");
        completeButton.className = "complete-btn";
        completeButton.textContent = task.completed
            ? "Completed"
            : "Complete";

        completeButton.addEventListener("click", function () {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {
            tasks = tasks.filter(function (item) {
                return item.id !== task.id;
            });

            saveTasks();
            displayTasks();
        });

        taskActions.appendChild(completeButton);
        taskActions.appendChild(deleteButton);

        taskItem.appendChild(taskDetails);
        taskItem.appendChild(taskActions);

        taskList.appendChild(taskItem);
    });

    updateDashboard();
}

function updateDashboard() {
    const total = tasks.length;

    const completed = tasks.filter(function (task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;

    progressFill.style.width = percentage + "%";
    progressText.textContent = percentage + "% completed";
}

taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = taskNameInput.value.trim();
    const subject = subjectInput.value.trim();
    const date = taskDateInput.value;

    if (name === "" || subject === "" || date === "") {
        alert("Please fill in all fields.");
        return;
    }

    const newTask = {
        id: Date.now(),
        name: name,
        subject: subject,
        date: date,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskForm.reset();
});

displayTasks();

const examNameInput = document.getElementById("examName");
const examDateInput = document.getElementById("examDate");
const saveExamButton = document.getElementById("saveExam");
const examResult = document.getElementById("examResult");

function showExamCountdown() {
    const savedExam = JSON.parse(localStorage.getItem("studyExam"));

    if (!savedExam) {
        examResult.innerHTML = "<p>No exam added yet.</p>";
        return;
    }

    examNameInput.value = savedExam.name;
    examDateInput.value = savedExam.date;

    const dateParts = savedExam.date.split("-");

    const examDate = new Date(
        Number(dateParts[0]),
        Number(dateParts[1]) - 1,
        Number(dateParts[2])
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const difference = examDate.getTime() - today.getTime();
    const daysLeft = Math.round(difference / (1000 * 60 * 60 * 24));

    if (daysLeft > 0) {
        examResult.textContent =
            savedExam.name + " is in " + daysLeft + " days!";
    } else if (daysLeft === 0) {
        examResult.textContent =
            "Your exam is today! All the best!";
    } else {
        examResult.textContent =
            savedExam.name + " date has passed.";
    }
}

saveExamButton.addEventListener("click", function () {
    const examName = examNameInput.value.trim();
    const examDate = examDateInput.value;

    if (examName === "" || examDate === "") {
        alert("Please enter exam name and date.");
        return;
    }

    const selectedParts = examDate.split("-");

    const selectedDate = new Date(
        Number(selectedParts[0]),
        Number(selectedParts[1]) - 1,
        Number(selectedParts[2])
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        alert("Please select today or a future date.");
        return;
    }

    const exam = {
        name: examName,
        date: examDate
    };

    localStorage.setItem("studyExam", JSON.stringify(exam));

    showExamCountdown();
});

showExamCountdown();

let timerSeconds = 25 * 60;
let timerInterval = null;

const timerDisplay = document.getElementById("timerDisplay");
const startTimerButton = document.getElementById("startTimer");
const pauseTimerButton = document.getElementById("pauseTimer");
const resetTimerButton = document.getElementById("resetTimer");
const timerMessage = document.getElementById("timerMessage");

function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

startTimerButton.addEventListener("click", function () {
    if (timerInterval !== null) {
        return;
    }

    timerMessage.textContent = "Stay focused! You can do it.";

    timerInterval = setInterval(function () {
        if (timerSeconds > 0) {
            timerSeconds--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            timerMessage.textContent = "Study session completed! Great job!";
            alert("Study session completed!");
        }
    }, 1000);
});

pauseTimerButton.addEventListener("click", function () {
    clearInterval(timerInterval);
    timerInterval = null;
    timerMessage.textContent = "Timer paused.";
});

resetTimerButton.addEventListener("click", function () {
    clearInterval(timerInterval);
    timerInterval = null;
    timerSeconds = 25 * 60;

    updateTimerDisplay();
    timerMessage.textContent = "Ready to focus?";
});

updateTimerDisplay();
