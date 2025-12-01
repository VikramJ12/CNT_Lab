package com.vit.result.controller;

import com.vit.result.model.*;
import com.vit.result.service.ResultService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class ResultController {
    @Autowired
    private ResultService resultService;
    
    @PostMapping("/students")
    public Student createStudent(@RequestBody Student student) {
        return resultService.createStudent(student);
    }
    
    @GetMapping("/subjects")
    public List<Subject> getAllSubjects() {
        return resultService.getAllSubjects();
    }
    
    @PostMapping("/marks")
    public Marks addMarks(@RequestBody Map<String, Object> request) {
        Long studentId = Long.valueOf(request.get("studentId").toString());
        Long subjectId = Long.valueOf(request.get("subjectId").toString());
        Double mseMarks = Double.valueOf(request.get("mseMarks").toString());
        Double eseMarks = Double.valueOf(request.get("eseMarks").toString());
        
        return resultService.addMarks(studentId, subjectId, mseMarks, eseMarks);
    }
    
    @GetMapping("/result/{rollNo}")
    public Map<String, Object> getResult(@PathVariable String rollNo) {
        return resultService.getResultByRollNo(rollNo);
    }
}
