# VIT Result Management System - Overview

## System Architecture

```
Frontend (React) ←→ REST API ←→ Backend (Spring Boot) ←→ Database (MySQL)
```

---

## Backend Structure (Spring Boot)

### File Organization

```
backend/
├── ResultApplication.java          # Main entry point - starts server
├── controller/
│   ├── ResultController.java       # Handles HTTP requests/responses
│   └── GlobalExceptionHandler.java # Catches and formats errors
├── service/
│   └── ResultService.java          # Business logic and calculations
├── repository/
│   ├── StudentRepository.java      # Database queries for students
│   ├── SubjectRepository.java      # Database queries for subjects
│   └── MarksRepository.java        # Database queries for marks
└── model/
    ├── Student.java                # Student table structure
    ├── Subject.java                # Subject table structure
    └── Marks.java                  # Marks table structure
```

### How Backend Works

**1. Models (Database Tables)**
- Define table structure using Java classes
- `@Entity` marks class as database table
- Fields become columns

**2. Repositories (Data Access)**
- Interface that extends JpaRepository
- Provides built-in methods: save(), findById(), findAll()
- Custom queries by method naming

**3. Service (Business Logic)**
- Validates data (marks range, duplicate students)
- Performs calculations (total = MSE×0.3 + ESE×0.7)
- Coordinates between repositories

**4. Controller (API Endpoints)**
- Receives HTTP requests from frontend
- Calls service methods
- Returns JSON responses

**5. Exception Handler**
- Catches all errors
- Returns consistent error format to frontend

### Data Flow Example

```
POST /api/students
↓
Controller receives JSON → Service validates → Repository saves to DB → Returns saved student
```

---

## Frontend Structure (React)

### File Organization

```
frontend/
├── main.jsx              # Entry point - renders App
├── App.jsx               # Navigation and routing
└── components/
    ├── AddMarks.jsx      # Form to add student and marks
    └── ViewResult.jsx    # Search and display results
```

### How Frontend Works

**1. main.jsx**
- Imports Bootstrap CSS
- Renders App component into HTML

**2. App.jsx**
- Sets up navigation bar
- Defines routes: "/" → AddMarks, "/result" → ViewResult

**3. AddMarks.jsx**
- **State:** Stores subjects, student info, marks, messages
- **useEffect:** Loads subjects from API on page load
- **Form:** User enters student details and marks in table
- **Submit:** Creates student, then adds marks for each subject
- **Reset:** Clears form after success

**4. ViewResult.jsx**
- **State:** Stores roll number, result data, errors
- **Search:** Fetches student data by roll number
- **Calculations:** Computes total marks, GPA, pass/fail
- **Display:** Shows student info, marks table, summary cards

### React Concepts Used

**State (useState)**
- Variables that trigger re-render when changed
- Example: `const [student, setStudent] = useState({})`

**Effects (useEffect)**
- Code that runs after component renders
- Used to fetch data from API

**Events**
- `onChange` - Input field changes
- `onSubmit` - Form submission

**Conditional Rendering**
- `{error && <div>Error</div>}` - Show only if error exists

---

## Complete Flow: Adding Student Marks

### Step 1: User Opens Add Marks Page
```
Browser → GET /subjects → Backend → Returns 4 subjects → Display in table
```

### Step 2: User Fills Form
- Enters: Roll No, Name, Semester
- Enters marks for each subject in table

### Step 3: User Clicks Submit
```
Frontend validates → POST /students → Backend creates student → Returns student with ID
↓
For each subject with marks:
  POST /marks → Backend calculates total → Saves to database
↓
Success message → Form resets
```

### Step 4: View Result
```
User enters roll number → GET /result/{rollNo} → Backend fetches student + marks
↓
Frontend calculates:
- Total marks (sum of all subjects)
- GPA (grade points × credits / total credits)
- Pass/Fail (all subjects >= 45)
↓
Display result with summary cards
```

---

## Key Logic

### Backend Calculations

**Total Marks:**
```
total = (MSE × 0.3) + (ESE × 0.7)
```

**Validation:**
- MSE: 0-30
- ESE: 0-70
- No duplicate students (unique roll number)

### Frontend Calculations

**GPA:**
```
For each subject:
  - Get grade based on marks (O=10, A+=9, A=8, etc.)
  - Multiply grade points by credits
Sum all (grade points × credits) / Total credits
```

**Pass/Fail:**
```
Pass if ALL subjects have marks >= 45
Otherwise Fail
```

**Grades:**
- 90-100: O (10 points)
- 80-89: A+ (9 points)
- 70-79: A (8 points)
- 60-69: B+ (7 points)
- 55-59: B (6 points)
- 50-54: C (5 points)
- 45-49: P (4 points)
- 0-44: F (0 points)

---

## API Communication

### Axios Requests

**GET (Fetch Data):**
```javascript
axios.get('http://localhost:8080/api/subjects')
  .then(response => console.log(response.data))
```

**POST (Send Data):**
```javascript
axios.post('http://localhost:8080/api/students', {
  rollNo: 'VIT001',
  name: 'John',
  semester: 5
})
```

### Error Handling

**Backend sends:**
```json
{
  "error": "Student already exists"
}
```

**Frontend displays:**
```javascript
catch (err) {
  setMessage({ text: err.response.data.error, type: 'danger' });
}
```

---

## Database Tables

**students**
```
id | roll_no | name | semester
1  | VIT001  | John | 5
```

**subjects**
```
id | subject_code | subject_name | credits
1  | CSE101       | Data Structures | 4
```

**marks**
```
id | student_id | subject_id | mse_marks | ese_marks | total_marks
1  | 1          | 1          | 25.5      | 62.0      | 51.15
```

---

## Summary

**Backend:** Handles data storage, validation, and calculations
**Frontend:** Provides user interface and displays results
**Communication:** REST API with JSON format
**Database:** MySQL stores all data with relationships
