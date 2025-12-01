CREATE DATABASE IF NOT EXISTS vit_result;
USE vit_result;

CREATE TABLE IF NOT EXISTS students (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    roll_no VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    semester INT NOT NULL
);

CREATE TABLE IF NOT EXISTS subjects (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    subject_code VARCHAR(20) UNIQUE NOT NULL,
    subject_name VARCHAR(100) NOT NULL,
    credits INT NOT NULL
);

CREATE TABLE IF NOT EXISTS marks (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    student_id BIGINT NOT NULL,
    subject_id BIGINT NOT NULL,
    mse_marks DECIMAL(5,2) NOT NULL,
    ese_marks DECIMAL(5,2) NOT NULL,
    total_marks DECIMAL(5,2) NOT NULL,
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (subject_id) REFERENCES subjects(id),
    UNIQUE KEY unique_student_subject (student_id, subject_id)
);

INSERT INTO subjects (subject_code, subject_name, credits) VALUES
('CSE101', 'Data Structures', 4),
('CSE102', 'Database Management', 4),
('CSE103', 'Operating Systems', 3),
('CSE104', 'Computer Networks', 3)
ON DUPLICATE KEY UPDATE subject_name=subject_name;
