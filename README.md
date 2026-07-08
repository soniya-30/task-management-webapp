# Task Manager

A responsive **Task Manager** web application built using **HTML, CSS, and JavaScript**. The application allows users to manage their daily tasks with persistent storage using the browser's Local Storage.

## Features

- Add new tasks
- Delete tasks
- Mark tasks as completed
- Filter tasks by:
  - All Tasks
  - Completed Tasks
  - Incomplete Tasks
- Persistent storage using Local Storage
- Responsive layout for desktop, tablet, and mobile devices
- Glassmorphism-inspired user interface
- Keyboard support (Press **Enter** to add a task)

---

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Local Storage API
- Google Fonts
- Material Icons

---

## Project Structure

```
Task-Manager/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## How It Works

### Adding a Task

- Enter a task in the input field.
- Click **Add Task** or press **Enter**.
- The task is stored as an object containing:
  - Unique ID
  - Task name
  - Completion status

Example:

```javascript
{
    id: 1752001234567,
    taskName: "Complete JavaScript Project",
    isComplete: false
}
```

---

### Completing a Task

- Click the checkbox beside a task.
- The completion status is updated.
- Changes are saved automatically in Local Storage.

---

### Deleting a Task

- Click the **Delete** button.
- The selected task is removed from both the UI and Local Storage.

---

### Filtering Tasks

Use the filter buttons to display:

- **All** – Displays every task.
- **Complete** – Displays only completed tasks.
- **Incomplete** – Displays only pending tasks.

---

## Local Storage

Tasks are saved using the browser's Local Storage, allowing them to remain available even after refreshing or reopening the browser.

Storage Key:

```
task
```

---

## Responsive Design

The application is responsive across different screen sizes.

### Desktop

- Full navigation bar
- Multi-column task layout

### Tablet

- Responsive input section
- Adaptive task grid

### Mobile

- Hamburger menu for filters
- Optimized button sizes
- Responsive layout

---

## Future Improvements

- Edit existing tasks
- Task counter
- Search tasks
- Due dates
- Priority levels
- Dark/Light theme toggle
- Confirmation modal before deletion
- Drag-and-drop task sorting

---

## Learning Outcomes

This project helped reinforce concepts such as:

- DOM Manipulation
- Event Handling
- Array Methods (`map()`, `filter()`, `find()`)
- Local Storage
- Dynamic UI Rendering
- Template Literals
- Responsive Web Design
- JavaScript Objects
- State Management using Arrays

---

## Getting Started

1. Clone the repository

```bash
git clone <repository-url>
```

2. Open the project folder.

3. Open `index.html` in your browser.

No additional dependencies or installations are required.

---

## Author

**Soniya Chougule**

B.Tech (Information Technology)

Frontend Developer | JavaScript Learner

---

## License

This project is open-source and available for learning and personal use.