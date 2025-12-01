# Backend Documentation - Spring Boot

## Architecture Overview

The backend follows a layered architecture pattern:

```
Controller Layer → Service Layer → Repository Layer → Database
```

---

## Project Structure

```
backend/
├── src/main/java/com/vit/result/
│   ├── ResultApplication.java          # Main application entry point
│   ├── controller/
│   │   ├── ResultController.java       # REST API endpoints
│   │   └── GlobalExceptionHandler.java # Error handling
│   ├── service/
│   │   └── ResultService.java          # Business logic
│   ├── repository/
│   │   ├── StudentRepository.java      # Student data access
│   │   ├── SubjectRepository.java      # Subject data access
│   │   └── MarksRepository.java        # Marks data access
│   └── model/
│       ├── Student.java                # Student entity
│       ├── Subject.java                # Subject entity
│       └── Marks.java                  # Marks entity
└── src/main/resources/
    ├── application.properties          # Configuration
    ├── schema.sql                      # Database schema
    └── dummy_data.sql                  # Sample data
```

---

## Core Components Explained

### 1. ResultApplication.java

**Purpose:** Entry point of Spring Boot application

```java
@SpringBootApplication
public class ResultApplication {
    public static void main(String[] args) {
        SpringApplication.run(ResultApplication.class, args);
    }
}
```

**Key Concepts:**
- `@SpringBootApplication` - Enables auto-configuration and component scanning
- `SpringApplication.run()` - Starts the embedded Tomcat server

---

### 2. Model Layer (Entities)

#### Student.java

**Purpose:** Represents student table in database

```java
@Entity
@Table(name = "students")
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String rollNo;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false)
    private Integer semester;
    
    // Getters and Setters
}
```

**Key Annotations:**
- `@Entity` - Marks class as JPA entity
- `@Table` - Maps to database table
- `@Id` - Primary key field
- `@GeneratedValue` - Auto-increment ID
- `@Column` - Column constraints

#### Subject.java

**Purpose:** Represents subject table

**Fields:**
- `id` - Primary key
- `subjectCode` - Unique identifier (CSE101)
- `subjectName` - Subject name
- `credits` - Credit hours

#### Marks.java

**Purpose:** Represents marks table with relationships

```java
@Entity
@Table(name = "marks")
public class Marks {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;
    
    @ManyToOne
    @JoinColumn(name = "subject_id", nullable = false)
    private Subject subject;
    
    private Double mseMarks;
    private Double eseMarks;
    private Double totalMarks;
}
```

**Key Concepts:**
- `@ManyToOne` - Many marks belong to one student/subject
- `@JoinColumn` - Foreign key column name

---

### 3. Repository Layer

**Purpose:** Data access interface using Spring Data JPA

#### StudentRepository.java

```java
public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByRollNo(String rollNo);
}
```

**Key Concepts:**
- `JpaRepository<Entity, ID>` - Provides CRUD operations
- Custom query methods by naming convention
- `findByRollNo` - Automatically generates SQL query

**Built-in Methods:**
- `save()` - Insert/Update
- `findById()` - Find by primary key
- `findAll()` - Get all records
- `deleteById()` - Delete record

#### MarksRepository.java

```java
public interface MarksRepository extends JpaRepository<Marks, Long> {
    List<Marks> findByStudentId(Long studentId);
}
```

---

### 4. Service Layer

**Purpose:** Contains business logic and calculations

#### ResultService.java

```java
@Service
public class ResultService {
    @Autowired
    private StudentRepository studentRepository;
    
    @Autowired
    private SubjectRepository subjectRepository;
    
    @Autowired
    private MarksRepository marksRepository;
    
    // Business methods
}
```

**Key Methods:**

**createStudent()**
```java
public Student createStudent(Student student) {
    // Check if student already exists
    if (studentRepository.findByRollNo(student.getRollNo()).isPresent()) {
        throw new RuntimeException("Student already exists");
    }
    return studentRepository.save(student);
}
```

**addMarks()**
```java
public Marks addMarks(Long studentId, Long subjectId, 
                      Double mseMarks, Double eseMarks) {
    // Validate marks range
    if (mseMarks < 0 || mseMarks > 30) {
        throw new RuntimeException("MSE marks must be 0-30");
    }
    if (eseMarks < 0 || eseMarks > 70) {
        throw new RuntimeException("ESE marks must be 0-70");
    }
    
    // Calculate total: MSE×30% + ESE×70%
    marks.setTotalMarks(mseMarks * 0.3 + eseMarks * 0.7);
    
    return marksRepository.save(marks);
}
```

**getResultByRollNo()**
```java
public Map<String, Object> getResultByRollNo(String rollNo) {
    Student student = studentRepository.findByRollNo(rollNo)
        .orElseThrow(() -> new NoSuchElementException("Student not found"));
    
    List<Marks> marksList = marksRepository.findByStudentId(student.getId());
    
    Map<String, Object> result = new HashMap<>();
    result.put("student", student);
    result.put("marks", marksList);
    return result;
}
```

**Key Concepts:**
- `@Service` - Marks class as service component
- `@Autowired` - Dependency injection
- Business validation before database operations
- Returns structured data for API response

---

### 5. Controller Layer

**Purpose:** Handles HTTP requests and responses

#### ResultController.java

```java
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class ResultController {
    @Autowired
    private ResultService resultService;
}
```

**Key Annotations:**
- `@RestController` - Combines @Controller + @ResponseBody
- `@RequestMapping` - Base URL path
- `@CrossOrigin` - Allows frontend to access API

**API Endpoints:**

**1. Create Student**
```java
@PostMapping("/students")
public Student createStudent(@RequestBody Student student) {
    return resultService.createStudent(student);
}
```
- `@PostMapping` - HTTP POST method
- `@RequestBody` - Converts JSON to Java object

**2. Get All Subjects**
```java
@GetMapping("/subjects")
public List<Subject> getAllSubjects() {
    return resultService.getAllSubjects();
}
```
- `@GetMapping` - HTTP GET method
- Returns JSON array

**3. Add Marks**
```java
@PostMapping("/marks")
public Marks addMarks(@RequestBody Map<String, Object> request) {
    Long studentId = Long.valueOf(request.get("studentId").toString());
    Long subjectId = Long.valueOf(request.get("subjectId").toString());
    Double mseMarks = Double.valueOf(request.get("mseMarks").toString());
    Double eseMarks = Double.valueOf(request.get("eseMarks").toString());
    
    return resultService.addMarks(studentId, subjectId, mseMarks, eseMarks);
}
```

**4. Get Result**
```java
@GetMapping("/result/{rollNo}")
public Map<String, Object> getResult(@PathVariable String rollNo) {
    return resultService.getResultByRollNo(rollNo);
}
```
- `@PathVariable` - Extracts value from URL path

---

### 6. Exception Handling

#### GlobalExceptionHandler.java

**Purpose:** Centralized error handling

```java
@RestControllerAdvice
public class GlobalExceptionHandler {
    
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, String>> handleException(Exception e) {
        Map<String, String> error = new HashMap<>();
        error.put("error", e.getMessage());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }
    
    @ExceptionHandler(NoSuchElementException.class)
    public ResponseEntity<Map<String, String>> handleNotFound(NoSuchElementException e) {
        Map<String, String> error = new HashMap<>();
        error.put("error", "Student not found");
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }
}
```

**Key Concepts:**
- `@RestControllerAdvice` - Global exception handler
- `@ExceptionHandler` - Catches specific exceptions
- Returns consistent error format to frontend

---

## Configuration

### application.properties

```properties
# Application name
spring.application.name=result-system

# Database connection
spring.datasource.url=jdbc:mysql://localhost:3306/vit_result
spring.datasource.username=root
spring.datasource.password=root

# JPA/Hibernate settings
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# Server port
server.port=8080
```

**Key Properties:**
- `ddl-auto=update` - Auto-creates/updates tables
- `show-sql=true` - Logs SQL queries in console

---

## How Data Flows

### Example: Adding Student Marks

1. **Frontend sends POST request:**
```json
{
  "studentId": 1,
  "subjectId": 1,
  "mseMarks": 25.5,
  "eseMarks": 62.0
}
```

2. **Controller receives request:**
- `@PostMapping("/marks")` method called
- JSON converted to Map

3. **Service processes:**
- Validates marks range
- Calculates total: 25.5×0.3 + 62×0.7 = 51.05
- Creates Marks object

4. **Repository saves:**
- `marksRepository.save()` executes SQL INSERT
- Returns saved entity with generated ID

5. **Response sent back:**
```json
{
  "id": 1,
  "student": {...},
  "subject": {...},
  "mseMarks": 25.5,
  "eseMarks": 62.0,
  "totalMarks": 51.05
}
```

---

## Testing APIs

### Using curl

**Create Student:**
```bash
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"rollNo":"VIT001","name":"John Doe","semester":5}'
```

**Get Result:**
```bash
curl http://localhost:8080/api/result/VIT001
```

---

## Common Issues & Solutions

**Issue:** Port 8080 already in use
**Solution:** 
```bash
# Find process
netstat -ano | findstr :8080
# Kill process
taskkill /F /PID <process_id>
```

**Issue:** Database connection failed
**Solution:** Check MySQL is running and credentials are correct

**Issue:** Table not found
**Solution:** Run schema.sql first
