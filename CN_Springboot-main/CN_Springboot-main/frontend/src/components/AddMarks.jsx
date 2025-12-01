import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

function AddMarks() {
  const [subjects, setSubjects] = useState([]);
  const [student, setStudent] = useState({ rollNo: '', name: '', semester: '' });
  const [marks, setMarks] = useState({});
  const [message, setMessage] = useState({ text: '', type: '' });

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });

    const hasMarks = Object.values(marks).some(m => m.mse && m.ese);
    if (!hasMarks) {
      setMessage({ text: 'Please enter marks for at least one subject', type: 'danger' });
      return;
    }

    try {
      const studentRes = await axios.post(`${API_URL}/students`, {
        rollNo: student.rollNo,
        name: student.name,
        semester: parseInt(student.semester)
      });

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

      setMessage({ text: 'Student and marks added successfully!', type: 'success' });
      setStudent({ rollNo: '', name: '', semester: '' });
      const resetMarks = {};
      subjects.forEach(sub => { resetMarks[sub.id] = { mse: '', ese: '' }; });
      setMarks(resetMarks);
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || 'Error submitting data';
      setMessage({ text: errorMsg, type: 'danger' });
    }
  };

  return (
    <div className="container my-5">
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">Add Student Marks</h3>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="card mb-4">
              <div className="card-header">
                <h5 className="mb-0">Student Information</h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-4">
                    <label className="form-label">Roll Number</label>
                    <input
                      type="text"
                      className="form-control"
                      required
                      value={student.rollNo}
                      onChange={(e) => setStudent({ ...student, rollNo: e.target.value })}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Student Name</label>
                    <input
                      type="text"
                      className="form-control"
                      required
                      value={student.name}
                      onChange={(e) => setStudent({ ...student, name: e.target.value })}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Semester</label>
                    <input
                      type="number"
                      className="form-control"
                      required
                      value={student.semester}
                      onChange={(e) => setStudent({ ...student, semester: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="card mb-4">
              <div className="card-header">
                <h5 className="mb-0">Subject Marks</h5>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-bordered table-hover">
                    <thead className="table-light">
                      <tr>
                        <th>Subject Code</th>
                        <th>Subject Name</th>
                        <th>Credits</th>
                        <th className="text-center">MSE Marks (30%)</th>
                        <th className="text-center">ESE Marks (70%)</th>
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
                              step="0.01"
                              min="0"
                              max="30"
                              placeholder="0-30"
                              value={marks[sub.id]?.mse || ''}
                              onChange={(e) => setMarks({ ...marks, [sub.id]: { ...marks[sub.id], mse: e.target.value } })}
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              className="form-control"
                              step="0.01"
                              min="0"
                              max="70"
                              placeholder="0-70"
                              value={marks[sub.id]?.ese || ''}
                              onChange={(e) => setMarks({ ...marks, [sub.id]: { ...marks[sub.id], ese: e.target.value } })}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg w-100">
              Submit Student Data
            </button>
          </form>

          {message.text && (
            <div className={`alert alert-${message.type} mt-4`} role="alert">
              {message.text}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AddMarks;
