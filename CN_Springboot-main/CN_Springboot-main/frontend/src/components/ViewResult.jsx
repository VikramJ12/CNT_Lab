import { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

function ViewResult() {
  const [rollNo, setRollNo] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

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

  const totalMarks = result?.marks.reduce((sum, m) => sum + m.totalMarks, 0) || 0;
  const totalCredits = result?.marks.reduce((sum, m) => sum + m.subject.credits, 0) || 0;
  const percentage = result?.marks.length ? (totalMarks / result.marks.length).toFixed(2) : 0;
  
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
  
  const gpa = result?.marks.length ? (
    result.marks.reduce((sum, m) => {
      const gradeInfo = getGrade(m.totalMarks);
      return sum + (gradeInfo.points * m.subject.credits);
    }, 0) / totalCredits
  ).toFixed(2) : 0;
  
  const isPassed = result?.marks.every(m => m.totalMarks >= 45);

  return (
    <div className="container my-5">
      <div className="card shadow mb-4">
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">View Student Result</h3>
        </div>
        <div className="card-body">
          <form onSubmit={fetchResult}>
            <div className="row g-3">
              <div className="col-md-9">
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="Enter Roll Number"
                  required
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                />
              </div>
              <div className="col-md-3">
                <button type="submit" className="btn btn-primary btn-lg w-100">
                  Search
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {result && (
        <>
          <div className="card shadow mb-4">
            <div className="card-header bg-success text-white">
              <h4 className="mb-0">{result.student.name}</h4>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <p className="mb-2"><strong>Roll Number:</strong> {result.student.rollNo}</p>
                </div>
                <div className="col-md-6">
                  <p className="mb-2"><strong>Semester:</strong> {result.student.semester}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card shadow mb-4">
            <div className="card-header">
              <h5 className="mb-0">Subject-wise Marks</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-bordered table-hover">
                  <thead className="table-light">
                    <tr>
                      <th>Subject Code</th>
                      <th>Subject Name</th>
                      <th className="text-center">MSE (30%)</th>
                      <th className="text-center">ESE (70%)</th>
                      <th className="text-center">Total Marks</th>
                      <th className="text-center">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.marks.map((mark, idx) => (
                      <tr key={idx}>
                        <td>{mark.subject.subjectCode}</td>
                        <td>{mark.subject.subjectName}</td>
                        <td className="text-center">{mark.mseMarks}</td>
                        <td className="text-center">{mark.eseMarks}</td>
                        <td className="text-center"><strong>{mark.totalMarks.toFixed(2)}</strong></td>
                        <td className="text-center"><span className="badge bg-primary">{getGrade(mark.totalMarks).grade}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-3 mb-3">
              <div className="card shadow border-primary">
                <div className="card-body text-center">
                  <h6 className="text-muted">Total Marks</h6>
                  <h2 className="text-primary">{totalMarks.toFixed(2)}</h2>
                </div>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="card shadow border-info">
                <div className="card-body text-center">
                  <h6 className="text-muted">Percentage</h6>
                  <h2 className="text-info">{percentage}%</h2>
                </div>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="card shadow border-warning">
                <div className="card-body text-center">
                  <h6 className="text-muted">GPA</h6>
                  <h2 className="text-warning">{gpa}</h2>
                </div>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className={`card shadow border-${isPassed ? 'success' : 'danger'}`}>
                <div className="card-body text-center">
                  <h6 className="text-muted">Result</h6>
                  <h2 className={`text-${isPassed ? 'success' : 'danger'}`}>{isPassed ? 'PASS' : 'FAIL'}</h2>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default ViewResult;
