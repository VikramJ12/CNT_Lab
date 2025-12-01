# Frontend Documentation - React

## Architecture Overview

React single-page application (SPA) with component-based architecture:

```
App (Router) → Pages (AddMarks, ViewResult) → API Calls → Backend
```

---

## Project Structure

```
frontend/
├── src/
│   ├── main.jsx                 # Application entry point
│   ├── App.jsx                  # Root component with routing
│   └── components/
│       ├── AddMarks.jsx         # Add student marks page
│       └── ViewResult.jsx       # View result page
├── index.html                   # HTML template
├── package.json                 # Dependencies
└── vite.config.js              # Vite configuration
```

---

## Core Concepts

### 1. React Basics

**What is React?**
- JavaScript library for building user interfaces
- Component-based: UI split into reusable pieces
- Declarative: Describe what UI should look like
- Virtual DOM: Efficient updates

**JSX Syntax:**
```jsx
// HTML-like syntax in JavaScript
const element = <h1>Hello World</h1>;

// JavaScript expressions in {}
const name = "John";
const greeting = <h1>Hello {name}</h1>;
```

---

### 2. Entry Point - main.jsx

**Purpose:** Renders React app into HTML

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

**Key Concepts:**
- `createRoot()` - Creates React root
- `StrictMode` - Highlights potential problems
- Imports Bootstrap CSS globally
- Renders `<App />` component into `<div id="root">`

---

### 3. Root Component - App.jsx

**Purpose:** Sets up routing and navigation

```jsx
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import AddMarks from './components/AddMarks';
import ViewResult from './components/ViewResult';

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <span className="navbar-brand">VIT Result Management System</span>
          <div className="navbar-nav ms-auto">
            <NavLink to="/" className="nav-link">Add Marks</NavLink>
            <NavLink to="/result" className="nav-link">View Result</NavLink>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<AddMarks />} />
        <Route path="/result" element={<ViewResult />} />
      </Routes>
    </BrowserRouter>
  );
}
```

**Key Concepts:**
- `BrowserRouter` - Enables client-side routing
- `Routes` - Container for route definitions
- `Route` - Maps URL path to component
- `NavLink` - Navigation link with active state
- Bootstrap classes for styling

---

### 4. AddMarks Component

**Purpose:** Form to add student information and marks

#### Component Structure

```jsx
function AddMarks() {
  // State management
  const [subjects, setSubjects] = useState([]);
  const [student, setStudent] = useState({ rollNo: '', name: '', semester: '' });
  const [marks, setMarks] = useState({});
  const [message, setMessage] = useState({ text: '', type: '' });
  
  // Effects and handlers
  useEffect(() => { /* Load subjects */ }, []);
  const handleSubmit = async (e) => { /* Submit form */ };
  
  // Render UI
  return ( /* JSX */ );
}
```

#### State Management with useState

**What is State?**
- Data that changes over time
- When state changes, component re-renders

```jsx
const [subjects, setSubjects] = useState([]);
```
- `subjects` - Current value
- `setSubjects` - Function to update value
- `[]` - Initial value (empty array)

**Example:**
```jsx
// Reading state
console.log(subjects);

// Updating state
setSubjects([{id: 1, name: "Math"}]);
```

#### Side Effects with useEffect

**Purpose:** Run code after component renders

```jsx
useEffect(() => {
  axios.get(`${API_URL}/subjects`).then(res => {
    setSubjects(res.data);
    const initialMarks = {};
    res.data.forEach(sub => {
      initialMarks[sub.id] = { mse: '', ese: '' };
    });
    setMarks(initialMarks);
  });
}, []);
```

**Key Concepts:**
- Runs after first render
- `[]` dependency array - runs only once
- Fetches subjects from API
- Initializes marks object

#### Form Handling

**Controlled Components:**
```jsx
<input
  type="text"
  className="form-control"
  value={student.rollNo}
  onChange={(e) => setStudent({ ...student, rollNo: e.target.value })}
/>
```

**How it works:**
1. Input value comes from state (`value={student.rollNo}`)
2. User types → `onChange` fires
3. `setStudent()` updates state
4. Component re-renders with new value

**Spread Operator:**
```jsx
{ ...student, rollNo: e.target.value }
```
- `...student` - Copy existing properties
- `rollNo: e.target.value` - Override rollNo

#### Form Submission

```jsx
const handleSubmit = async (e) => {
  e.preventDefault(); // Prevent page reload
  
  // Validation
  const hasMarks = Object.values(marks).some(m => m.mse && m.ese);
  if (!hasMarks) {
    setMessage({ text: 'Enter marks for at least one subject', type: 'danger' });
    return;
  }
  
  try {
    // Create student
    const studentRes = await axios.post(`${API_URL}/students`, {
      rollNo: student.rollNo,
      name: student.name,
      semester: parseInt(student.semester)
    });
    
    // Add marks for each subject
    for (const subId in marks) {
      if (marks[subId].mse && marks[subId].ese) {
        await axios.post(`${API_URL}/marks`, {
          studentId: studentRes.data.id,
          subjectId: parseInt(subId),
          mseMarks: parseFloat(marks[subId].mse),
          eseMarks: parseFloat(marks[subId].ese)
        });
      }
    }
    
    // Success
    setMessage({ text: 'Success!', type: 'success' });
    
    // Reset form
    setStudent({ rollNo: '', name: '', semester: '' });
    const resetMarks = {};
    subjects.forEach(sub => { resetMarks[sub.id] = { mse: '', ese: '' }; });
    setMarks(resetMarks);
    
  } catch (err) {
    setMessage({ text: err.response?.data?.error || 'Error', type: 'danger' });
  }
};
```

**Key Concepts:**
- `async/await` - Handle asynchronous operations
- `try/catch` - Error handling
- Sequential API calls (student first, then marks)
- Form reset after success

#### Rendering Table

```jsx
<table className="table table-bordered table-hover">
  <thead className="table-light">
    <tr>
      <th>Subject Code</th>
      <th>Subject Name</th>
      <th>Credits</th>
      <th>MSE Marks</th>
      <th>ESE Marks</th>
    </tr>
  </thead>
  <tbody>
    {subjects.map((sub) => (
      <tr key={sub.id}>
        <td>{sub.subjectCode}</td>
        <td>{sub.subjectName}</td>
        <td>{sub.credits}</td>
        <td>
          <input
            type="number"
            className="form-control"
            value={marks[sub.id]?.mse || ''}
            onChange={(e) => setMarks({ 
              ...marks, 
              [sub.id]: { ...marks[sub.id], mse: e.target.value } 
            })}
          />
        </td>
        <td>
          <input
            type="number"
            className="form-control"
            value={marks[sub.id]?.ese || ''}
            onChange={(e) => setMarks({ 
              ...marks, 
              [sub.id]: { ...marks[sub.id], ese: e.target.value } 
            })}
          />
        </td>
      </tr>
    ))}
  </tbody>
</table>
```

**Key Concepts:**
- `map()` - Loop through array and create elements
- `key={sub.id}` - Unique identifier for React
- Optional chaining `marks[sub.id]?.mse` - Safe access
- Nested state updates for marks object

---

### 5. ViewResult Component

**Purpose:** Search and display student results

#### Component Structure

```jsx
function ViewResult() {
  const [rollNo, setRollNo] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  
  const fetchResult = async (e) => { /* Fetch data */ };
  
  // Calculations
  const totalMarks = result?.marks.reduce((sum, m) => sum + m.totalMarks, 0) || 0;
  const gpa = /* Calculate GPA */;
  const isPassed = result?.marks.every(m => m.totalMarks >= 45);
  
  return ( /* JSX */ );
}
```

#### Fetching Data

```jsx
const fetchResult = async (e) => {
  e.preventDefault();
  setError('');
  setResult(null);
  
  if (!rollNo.trim()) {
    setError('Please enter a roll number');
    return;
  }
  
  try {
    const res = await axios.get(`${API_URL}/result/${rollNo}`);
    setResult(res.data);
  } catch (err) {
    const errorMsg = err.response?.data?.error || 'Student not found';
    setError(errorMsg);
  }
};
```

**Key Concepts:**
- Clear previous results before search
- Validate input
- GET request with URL parameter
- Handle success and error cases

#### Calculations

**Total Marks:**
```jsx
const totalMarks = result?.marks.reduce((sum, m) => sum + m.totalMarks, 0) || 0;
```
- `reduce()` - Sum all marks
- `?.` - Optional chaining (safe if result is null)
- `|| 0` - Default value

**Grade Calculation:**
```jsx
const getGrade = (marks) => {
  if (marks >= 90) return { grade: 'O', points: 10 };
  if (marks >= 80) return { grade: 'A+', points: 9 };
  if (marks >= 70) return { grade: 'A', points: 8 };
  if (marks >= 60) return { grade: 'B+', points: 7 };
  if (marks >= 55) return { grade: 'B', points: 6 };
  if (marks >= 50) return { grade: 'C', points: 5 };
  if (marks >= 45) return { grade: 'P', points: 4 };
  return { grade: 'F', points: 0 };
};
```

**GPA Calculation:**
```jsx
const gpa = result?.marks.length ? (
  result.marks.reduce((sum, m) => {
    const gradeInfo = getGrade(m.totalMarks);
    return sum + (gradeInfo.points * m.subject.credits);
  }, 0) / totalCredits
).toFixed(2) : 0;
```
- Formula: (Sum of Grade Points × Credits) / Total Credits
- `toFixed(2)` - Round to 2 decimal places

**Pass/Fail:**
```jsx
const isPassed = result?.marks.every(m => m.totalMarks >= 45);
```
- `every()` - Returns true if all marks >= 45

#### Conditional Rendering

```jsx
{error && (
  <div className="alert alert-danger">
    {error}
  </div>
)}

{result && (
  <div className="card">
    {/* Display result */}
  </div>
)}
```

**How it works:**
- `error &&` - Show only if error exists
- `result &&` - Show only if result exists
- Short-circuit evaluation

---

## HTTP Requests with Axios

### Setup

```jsx
import axios from 'axios';
const API_URL = 'http://localhost:8080/api';
```

### GET Request

```jsx
const response = await axios.get(`${API_URL}/subjects`);
console.log(response.data); // Array of subjects
```

### POST Request

```jsx
const response = await axios.post(`${API_URL}/students`, {
  rollNo: 'VIT001',
  name: 'John Doe',
  semester: 5
});
console.log(response.data); // Created student object
```

### Error Handling

```jsx
try {
  const response = await axios.get(`${API_URL}/result/VIT001`);
  setResult(response.data);
} catch (err) {
  console.log(err.response.status); // 404
  console.log(err.response.data.error); // Error message
}
```

---

## Bootstrap Components Used

### Cards
```jsx
<div className="card shadow">
  <div className="card-header bg-primary text-white">
    <h3>Title</h3>
  </div>
  <div className="card-body">
    Content
  </div>
</div>
```

### Forms
```jsx
<div className="mb-3">
  <label className="form-label">Label</label>
  <input type="text" className="form-control" />
</div>
```

### Tables
```jsx
<table className="table table-bordered table-hover">
  <thead className="table-light">
    <tr><th>Header</th></tr>
  </thead>
  <tbody>
    <tr><td>Data</td></tr>
  </tbody>
</table>
```

### Buttons
```jsx
<button className="btn btn-primary btn-lg">Submit</button>
```

### Alerts
```jsx
<div className="alert alert-success">Success message</div>
<div className="alert alert-danger">Error message</div>
```

---

## React Hooks Summary

### useState
```jsx
const [value, setValue] = useState(initialValue);
```
- Manages component state
- Re-renders on update

### useEffect
```jsx
useEffect(() => {
  // Code to run
}, [dependencies]);
```
- Runs after render
- `[]` - Run once
- `[value]` - Run when value changes

---

## Common Patterns

### Loading State
```jsx
const [loading, setLoading] = useState(false);

const fetchData = async () => {
  setLoading(true);
  try {
    const res = await axios.get(url);
    setData(res.data);
  } finally {
    setLoading(false);
  }
};

return loading ? <div>Loading...</div> : <div>{data}</div>;
```

### Form Validation
```jsx
const [errors, setErrors] = useState({});

const validate = () => {
  const newErrors = {};
  if (!name) newErrors.name = 'Name is required';
  if (!email.includes('@')) newErrors.email = 'Invalid email';
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

const handleSubmit = (e) => {
  e.preventDefault();
  if (validate()) {
    // Submit
  }
};
```

---

## Development Tools

### Vite Dev Server
```bash
npm run dev
```
- Hot Module Replacement (HMR)
- Fast refresh on file changes
- Runs on http://localhost:5173

### Browser DevTools
- **React DevTools** - Inspect component tree
- **Network Tab** - Monitor API calls
- **Console** - View logs and errors

---

## Common Issues & Solutions

**Issue:** CORS error
**Solution:** Backend has `@CrossOrigin` annotation

**Issue:** State not updating
**Solution:** Always create new object/array
```jsx
// Wrong
state.push(item);

// Correct
setState([...state, item]);
```

**Issue:** Infinite loop in useEffect
**Solution:** Add proper dependencies
```jsx
useEffect(() => {
  fetchData();
}, []); // Add empty array
```

---

## Best Practices

1. **Component Organization**
   - One component per file
   - Keep components small and focused

2. **State Management**
   - Keep state as local as possible
   - Lift state up when needed by multiple components

3. **Error Handling**
   - Always use try/catch with async operations
   - Show user-friendly error messages

4. **Performance**
   - Use `key` prop in lists
   - Avoid inline function definitions in render

5. **Code Style**
   - Use meaningful variable names
   - Add comments for complex logic
   - Keep functions small
