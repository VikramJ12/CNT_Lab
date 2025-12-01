package com.vit.result.service;

import com.vit.result.model.*;
import com.vit.result.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class ResultService {
    @Autowired
    private StudentRepository studentRepository;
    
    @Autowired
    private SubjectRepository subjectRepository;
    
    @Autowired
    private MarksRepository marksRepository;
    
    public Student createStudent(Student student) {
        if (studentRepository.findByRollNo(student.getRollNo()).isPresent()) {
            throw new RuntimeException("Student with roll number " + student.getRollNo() + " already exists");
        }
        return studentRepository.save(student);
    }
    
    public List<Subject> getAllSubjects() {
        return subjectRepository.findAll();
    }
    
    public Marks addMarks(Long studentId, Long subjectId, Double mseMarks, Double eseMarks) {
        Student student = studentRepository.findById(studentId)
            .orElseThrow(() -> new RuntimeException("Student not found"));
        Subject subject = subjectRepository.findById(subjectId)
            .orElseThrow(() -> new RuntimeException("Subject not found"));
        
        if (mseMarks < 0 || mseMarks > 30) {
            throw new RuntimeException("MSE marks must be between 0 and 30");
        }
        if (eseMarks < 0 || eseMarks > 70) {
            throw new RuntimeException("ESE marks must be between 0 and 70");
        }
        
        Marks marks = new Marks();
        marks.setStudent(student);
        marks.setSubject(subject);
        marks.setMseMarks(mseMarks);
        marks.setEseMarks(eseMarks);
        marks.setTotalMarks(mseMarks * 0.3 + eseMarks * 0.7);
        
        return marksRepository.save(marks);
    }
    
    public Map<String, Object> getResultByRollNo(String rollNo) {
        Student student = studentRepository.findByRollNo(rollNo)
            .orElseThrow(() -> new NoSuchElementException("Student with roll number " + rollNo + " not found"));
        List<Marks> marksList = marksRepository.findByStudentId(student.getId());
        
        if (marksList.isEmpty()) {
            throw new RuntimeException("No marks found for this student");
        }
        
        Map<String, Object> result = new HashMap<>();
        result.put("student", student);
        result.put("marks", marksList);
        
        return result;
    }
}
