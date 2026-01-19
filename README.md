# Todo List Application

A modern, responsive, and feature-rich todo list application built with React and Vite. Manage your daily tasks efficiently with an intuitive interface and persistent local storage.

## Features

✨ **Core Functionality**
- ➕ Add new todos with a simple form
- ✅ Mark todos as completed/uncompleted
- ✏️ Edit existing todos inline
- 🗑️ Delete individual todos
- 🧹 Clear all completed todos at once
- 📊 View completion progress (completed/total count)

🎨 **User Experience**
- Responsive design that works on mobile, tablet, and desktop
- Beautiful gradient background with modern UI elements
- Smooth transitions and hover effects
- Focus-aware form inputs
- Empty state message when no todos exist
- Clean, organized layout using Tailwind CSS

💾 **Data Persistence**
- Automatic saving to browser's localStorage
- Todos persist across browser sessions
- Data includes timestamps for when todos were created

## Tech Stack

- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite 7.2.4
- **Styling**: Tailwind CSS (via utility classes)
- **JavaScript Runtime**: ES modules
- **Code Quality**: ESLint with React plugins

## Project Structure

```
ACTANOS-TASK/
├── src/
│   ├── pages/
│   │   └── TodoList.jsx          # Main page component with state management
│   ├── components/
│   │   ├── TodoForm.jsx          # Form for adding new todos
│   │   └── TodoItem.jsx          # Individual todo item component
│   ├── App.jsx                   # Root application component
│   ├── main.jsx                  # Entry point
│   ├── App.css                   # Application styles
│   └── index.css                 # Global styles
├── public/                       # Static assets
├── index.html                    # HTML template
├── package.json                  # Project dependencies
├── vite.config.js               # Vite configuration
├── eslint.config.js             # ESLint configuration
└── README.md                     # This file
```

## Getting Started

### Prerequisites
- Node.js 16.0.0 or higher
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
```bash
npm install
```

### Running the Development Server

Start the development server with hot module reloading:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Create an optimized production build:
```bash
npm run build
```

The compiled files will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

### Code Quality

Run ESLint to check code quality:
```bash
npm run lint
```

## Component Documentation

### TodoList (src/pages/TodoList.jsx)
The main page component that manages all application state and logic.

**Features:**
- State management for todos array
- LocalStorage integration for persistence
- Todo CRUD operations (Create, Read, Update, Delete)
- Completion tracking and statistics
- Responsive grid layout

**Methods:**
- `addTodo(text)`: Add a new todo item
- `toggleTodo(id)`: Toggle completion status
- `deleteTodo(id)`: Remove a todo item
- `editTodo(id, newText)`: Update todo text

### TodoForm (src/components/TodoForm.jsx)
Input form component for creating new todos.

**Features:**
- Text input with placeholder
- Form submission handling
- Input validation (trims whitespace)
- Responsive button with hover effects
- Mobile-friendly layout

### TodoItem (src/components/TodoItem.jsx)
Individual todo item component with action buttons.

**Features:**
- Display todo text and completion status
- Toggle completion checkbox
- Edit functionality
- Delete button
- Responsive spacing and styling

## Data Structure

Each todo item has the following structure:
```javascript
{
  id: number,              // Unique identifier (timestamp)
  text: string,            // Todo description
  completed: boolean,      // Completion status
  createdAt: string        // ISO timestamp of creation
}
```

## Styling

The application uses Tailwind CSS utility classes for responsive design with breakpoints:
- **Mobile First**: Base styles target small screens
- **sm**: 640px and up
- **md**: 768px and up
- **lg**: 1024px and up
- **xl**: 1280px and up

Color scheme:
- Primary: Blue (#3B82F6)
- Secondary: Gray tones
- Accents: Red for delete actions, Green for completed items

## Browser Compatibility

The application works in all modern browsers that support:
- ES6 JavaScript
- LocalStorage API
- CSS Grid and Flexbox
- CSS Variables

## Performance

- **Fast Refresh**: Hot Module Replacement (HMR) for instant feedback during development
- **Code Splitting**: Vite automatically optimizes bundle size
- **Lazy Loading**: Optimized asset loading strategy
- **Minimal Dependencies**: Only essential packages included

## LocalStorage

The app stores todos in the browser's localStorage under the key `todos`. Data is automatically saved whenever the todos array changes and loaded on page refresh.

**Storage format**: JSON array of todo objects

## Future Enhancements

Potential features for future versions:
- Todo categories/tags
- Due dates and reminders
- Drag-and-drop to reorder
- Dark mode toggle
- Todo filtering (All, Active, Completed)
- Export/Import functionality
- Cloud synchronization
- Recurring todos

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Feel free to fork this project and submit pull requests with improvements.

## Support

For issues, questions, or suggestions, please open an issue in the repository.

---

**Made with ❤️ using React + Vite**
