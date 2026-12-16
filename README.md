# Todo List

A task management application built with React and Vite. It allows users to organize their daily tasks, manage their progress, and keep track of completed and active tasks through a clean and responsive interface.

## Description

Todo List is a web application developed as part of the Code the Dream React curriculum.

The application provides an authenticated environment where users can create, view, edit, complete, delete, search, filter, and organize their tasks. It also includes pagination and a profile page with a summary of task activity.

The interface was designed with a focus on usability, accessibility, and responsive design.

## Features

### Task Management

- Create new tasks.
- View existing tasks.
- Edit existing tasks.
- Mark tasks as completed or active.
- Delete tasks with confirmation.
- Search tasks by title.
- Filter tasks by status.
- Sort tasks and change the sorting order.
- Navigate through tasks using pagination.
- Display an informative message when no tasks match the search.

### User Authentication

- Log in with user credentials.
- Maintain an authenticated session.
- Log out securely.
- Access protected pages.

### User Profile

- View account information.
- See the total number of tasks.
- Track completed and active tasks.
- View the task completion percentage.

### User Interface

- Responsive layout for desktop and mobile devices.
- Navigation between application pages.
- Reusable React components.
- Form validation and user feedback.
- Consistent styling using CSS Modules.
- Keyboard focus indicators and accessible form labels.

## Technologies Used

- **React** – Building interactive user interfaces.
- **JavaScript** – Application logic and functionality.
- **React Router** – Navigation and routing between pages.
- **Vite** – Development server and build tool.
- **CSS Modules** – Component-level styling.
- **HTML** – Application structure.

## Screenshots

Screenshots of the application on desktop and mobile devices will be added here.

### Desktop View

![Todo List Desktop Screenshot](screenshots/desktop.png)

### Mobile View

![Todo List Mobile Screenshot](screenshots/mobile.png)

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/BJocelyn/Todo-List.git
```

Navigate to the project directory:

```bash
cd Todo-List
```

Install the dependencies:

```bash
npm install
```

## Available Scripts

Start the development server:

```bash
npm run dev
```

Build the application for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Open the local URL provided by Vite in your browser.

**Note:** The application communicates with a backend API for authentication and task management. The backend must be available and properly configured for these features to work.

## Design Decisions

The application uses an Earthy Forest-inspired visual theme, combining warm neutral backgrounds with green accents to create a clean and consistent interface.

- **Typography:** Lora for headings and Century Gothic for the main interface text.
- **Color palette:** Soft beige, off-white, and forest green tones.
- **Buttons and inputs:** Rounded shapes for a consistent, modern appearance.
- **Layout:** Centered content and spacious sections to improve readability.
- **Navigation:** A sticky navigation bar that keeps the main application links accessible.
- **Responsive design:** Adaptable layouts for desktop and mobile screens.

The design prioritizes readability, usability, and consistency across application pages.

## Code Quality and Security

- Reusable components and organized project structure.
- React Hooks for state and effect management.
- Client-side form validation.
- Error handling and user feedback for API operations.
- Authenticated API requests using session credentials and CSRF token headers.
- Accessible labels and keyboard focus indicators.

## Project Goals

This project demonstrates the use of React fundamentals and more advanced concepts, including:

- Components and props.
- State management with React Hooks.
- Event handling.
- Effects and references.
- Context API.
- API requests and asynchronous operations.
- Authentication and protected routes.
- Responsive and accessible user interface design.

## Future Improvements

Potential improvements for future versions include:

- Add task due dates and reminders.
- Add task categories or priority levels.
- Improve task organization with additional filtering options.
- Expand profile customization.
- Add automated tests for important application features.

## License

No open-source license has been assigned to this project. It is currently an educational project developed as part of the Code the Dream React curriculum.

## Contact

**GitHub:** [BJocelyn](https://github.com/BJocelyn)

**Repository:** [Todo List](https://github.com/BJocelyn/Todo-List)
