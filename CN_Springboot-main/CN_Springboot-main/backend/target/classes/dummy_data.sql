USE vit_result;

-- Insert students
INSERT INTO students (roll_no, name, semester) VALUES
('VIT2021001', 'Rahul Sharma', 5),
('VIT2021002', 'Priya Patel', 5),
('VIT2021003', 'Amit Kumar', 5),
('VIT2021004', 'Sneha Reddy', 5),
('VIT2021005', 'Arjun Singh', 5);

-- Insert marks for VIT2021001
INSERT INTO marks (student_id, subject_id, mse_marks, ese_marks, total_marks) VALUES
(1, 1, 25.5, 62.0, 51.15),
(1, 2, 28.0, 65.5, 54.25),
(1, 3, 24.0, 58.0, 47.80),
(1, 4, 27.5, 63.5, 52.70);

-- Insert marks for VIT2021002
INSERT INTO marks (student_id, subject_id, mse_marks, ese_marks, total_marks) VALUES
(2, 1, 29.0, 68.0, 56.30),
(2, 2, 27.5, 66.0, 54.45),
(2, 3, 26.0, 64.5, 52.95),
(2, 4, 28.5, 67.0, 55.45);

-- Insert marks for VIT2021003
INSERT INTO marks (student_id, subject_id, mse_marks, ese_marks, total_marks) VALUES
(3, 1, 22.0, 55.0, 45.10),
(3, 2, 24.5, 60.0, 49.35),
(3, 3, 23.0, 57.5, 47.15),
(3, 4, 25.0, 61.0, 50.20);

-- Insert marks for VIT2021004
INSERT INTO marks (student_id, subject_id, mse_marks, ese_marks, total_marks) VALUES
(4, 1, 30.0, 70.0, 58.00),
(4, 2, 29.5, 69.0, 57.15),
(4, 3, 28.0, 67.5, 55.65),
(4, 4, 29.0, 68.5, 56.65);

-- Insert marks for VIT2021005
INSERT INTO marks (student_id, subject_id, mse_marks, ese_marks, total_marks) VALUES
(5, 1, 26.0, 63.0, 51.90),
(5, 2, 27.0, 64.5, 53.25),
(5, 3, 25.5, 62.5, 51.40),
(5, 4, 26.5, 63.5, 52.40);
