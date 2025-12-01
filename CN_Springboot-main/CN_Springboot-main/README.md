# VIT Student Result Management System

A full-stack web application for managing student results with Spring Boot backend and React frontend.

## Project Overview

This system allows:
- Adding student information and marks for multiple subjects
- Viewing student results with GPA calculation
- Automatic grade assignment and pass/fail determination

---

## Technology Stack

### Backend
- **Spring Boot 3.2.0** - Java framework for REST APIs
- **MySQL** - Relational database
- **JPA/Hibernate** - ORM for database operations
- **Maven** - Build and dependency management

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Bootstrap 5** - CSS framework
- **Axios** - HTTP client for API calls
- **React Router** - Client-side routing

---

## Database Schema

### Tables

**students**
- `id` - Primary key (auto-increment)
- `roll_no` - Unique student identifier
- `name` - Student name
- `semester` - Current semester

**subjects**
- `id` - Primary key (auto-increment)
- `subject_code` - Unique subject code (e.g., CSE101)
- `subject_name` - Subject name
- `credits` - Credit hours

**marks**
- `id` - Primary key (auto-increment)
- `student_id` - Foreign key to students
- `subject_id` - Foreign key to subjects
- `mse_marks` - Mid-semester marks (30%)
- `ese_marks` - End-semester marks (70%)
- `total_marks` - Calculated total (MSE×0.3 + ESE×0.7)

---

## Setup Instructions

### Prerequisites
- Java 17 or higher
- MySQL 8.0 or higher
- Node.js 16 or higher
- Maven 3.6 or higher

### Database Setup

1. Create database:
```sql
CREATE DATABASE vit_result;
```

2. Run schema:
```bash
mysql -u root -p vit_result < backend/src/main/resources/schema.sql
```

3. (Optional) Load dummy data:
```bash
mysql -u root -p vit_result < backend/src/main/resources/dummy_data.sql
```

### Backend Setup

1. Navigate to backend:
```bash
cd backend
```

2. Update `src/main/resources/application.properties`:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

3. Run application:
```bash
mvn spring-boot:run
```

Backend runs on: http://localhost:8080

### Frontend Setup

1. Navigate to frontend:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start dev server:
```bash
npm run dev
```

Frontend runs on: http://localhost:5173

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/students` | Create new student |
| GET | `/api/subjects` | Get all subjects |
| POST | `/api/marks` | Add marks for a subject |
| GET | `/api/result/{rollNo}` | Get student result |

---

## Grading System

| Marks Range | Grade | Grade Points |
|-------------|-------|--------------|
| 90-100 | O | 10 |
| 80-89 | A+ | 9 |
| 70-79 | A | 8 |
| 60-69 | B+ | 7 |
| 55-59 | B | 6 |
| 50-54 | C | 5 |
| 45-49 | P | 4 |
| 0-44 | F | 0 |

**Pass Criteria:** All subjects must have marks >= 45

**GPA Calculation:** (Sum of Grade Points × Credits) / Total Credits

---

## Default Subjects

1. CSE101 - Data Structures (4 credits)
2. CSE102 - Database Management (4 credits)
3. CSE103 - Operating Systems (3 credits)
4. CSE104 - Computer Networks (3 credits)
