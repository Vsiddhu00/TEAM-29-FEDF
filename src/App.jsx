import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, Clock, Star, User, BookOpen, Calendar, MessageSquare } from 'lucide-react';
import LoginForm from './LoginForm';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('student');
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      title: 'React Components Assignment',
      description: 'Build a todo list application using React hooks',
      dueDate: '2025-11-15',
      maxScore: 100,
      submissions: [
        { studentName: 'Alice Johnson', submitted: true, grade: 95, feedback: 'Excellent work! Great use of hooks.' }
      ]
    },
    {
      id: 2,
      title: 'CSS Flexbox Layout',
      description: 'Create a responsive navigation bar using flexbox',
      dueDate: '2025-11-20',
      maxScore: 100,
      submissions: [
        { studentName: 'Bob Smith', submitted: true, grade: null, feedback: '' }
      ]
    }
  ]);
  
  const [studentSubmissions, setStudentSubmissions] = useState([
    { id: 1, assignmentTitle: 'React Components Assignment', submitted: true, grade: 95, feedback: 'Excellent work!', submittedDate: '2025-11-14' },
    { id: 2, assignmentTitle: 'CSS Flexbox Layout', submitted: false, grade: null, feedback: '', submittedDate: null }
  ]);

  const [newAssignment, setNewAssignment] = useState({ title: '', description: '', dueDate: '', maxScore: 100 });
  const [selectedFile, setSelectedFile] = useState(null);
  const [gradeInput, setGradeInput] = useState({});
  const [feedbackInput, setFeedbackInput] = useState({});

  const handleCreateAssignment = () => {
    if (newAssignment.title && newAssignment.dueDate) {
      setAssignments([...assignments, { ...newAssignment, id: Date.now(), submissions: [] }]);
      setNewAssignment({ title: '', description: '', dueDate: '', maxScore: 100 });
    }
  };

  const handleSubmitAssignment = (assignmentId) => {
    if (selectedFile) {
      setStudentSubmissions(studentSubmissions.map(sub => 
        sub.id === assignmentId ? { ...sub, submitted: true, submittedDate: new Date().toISOString().split('T')[0] } : sub
      ));
      setSelectedFile(null);
      alert('Assignment submitted successfully!');
    }
  };

  const handleGradeSubmission = (assignmentId, studentIndex) => {
    const grade = gradeInput[`${assignmentId}-${studentIndex}`];
    const feedback = feedbackInput[`${assignmentId}-${studentIndex}`];
    
    setAssignments(assignments.map(assignment => {
      if (assignment.id === assignmentId) {
        const updatedSubmissions = [...assignment.submissions];
        updatedSubmissions[studentIndex] = { ...updatedSubmissions[studentIndex], grade: Number(grade), feedback };
        return { ...assignment, submissions: updatedSubmissions };
      }
      return assignment;
    }));
    
    alert('Grade submitted successfully!');
  };

  const handleLogin = (credentials) => {
    if (credentials.email && credentials.password) {
      setIsLoggedIn(true);
    }
  };

  if (!isLoggedIn) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.logo}>
          <BookOpen size={32} />
          <span>EduAssign Pro</span>
        </div>
        <div style={styles.roleSwitch}>
          <button 
            style={styles.roleButton(userRole === 'teacher')}
            onClick={() => setUserRole('teacher')}
          >
            <User size={18} />
            Teacher
          </button>
          <button 
            style={styles.roleButton(userRole === 'student')}
            onClick={() => setUserRole('student')}
          >
            <User size={18} />
            Student
          </button>
        </div>
      </div>

      <div style={styles.mainContent}>
        {userRole === 'teacher' ? (
          <>
            <div style={styles.grid}>
              <div style={styles.statsCard}>
                <FileText size={48} />
                <div>
                  <div style={styles.statNumber}>{assignments.length}</div>
                  <div style={styles.statLabel}>Total Assignments</div>
                </div>
              </div>
              <div style={{...styles.statsCard, background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}>
                <CheckCircle size={48} />
                <div>
                  <div style={styles.statNumber}>
                    {assignments.reduce((acc, a) => acc + a.submissions.filter(s => s.grade !== null).length, 0)}
                  </div>
                  <div style={styles.statLabel}>Graded Submissions</div>
                </div>
              </div>
            </div>

            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <div style={styles.cardTitle}>
                  <Upload size={24} color="#667eea" />
                  Create New Assignment
                </div>
              </div>
              <input
                style={styles.input}
                placeholder="Assignment Title"
                value={newAssignment.title}
                onChange={(e) => setNewAssignment({...newAssignment, title: e.target.value})}
              />
              <textarea
                style={styles.textarea}
                placeholder="Assignment Description"
                value={newAssignment.description}
                onChange={(e) => setNewAssignment({...newAssignment, description: e.target.value})}
              />
              <input
                style={styles.input}
                type="date"
                value={newAssignment.dueDate}
                onChange={(e) => setNewAssignment({...newAssignment, dueDate: e.target.value})}
              />
              <input
                style={styles.input}
                type="number"
                placeholder="Max Score"
                value={newAssignment.maxScore}
                onChange={(e) => setNewAssignment({...newAssignment, maxScore: e.target.value})}
              />
              <button style={styles.button} onClick={handleCreateAssignment}>
                <Upload size={18} />
                Create Assignment
              </button>
            </div>

            {assignments.map(assignment => (
              <div key={assignment.id} style={styles.card}>
                <div style={styles.cardHeader}>
                  <div style={styles.cardTitle}>
                    <FileText size={20} color="#667eea" />
                    {assignment.title}
                  </div>
                  <div style={{display: 'flex', gap: '8px', alignItems: 'center'}}>
                    <Calendar size={16} color="#6b7280" />
                    <span style={{fontSize: '14px', color: '#6b7280'}}>Due: {assignment.dueDate}</span>
                  </div>
                </div>
                <p style={{color: '#6b7280', marginBottom: '16px'}}>{assignment.description}</p>
                
                {assignment.submissions.length > 0 && (
                  <div>
                    <h4 style={{marginBottom: '12px', color: '#1f2937'}}>Submissions ({assignment.submissions.length})</h4>
                    {assignment.submissions.map((submission, idx) => (
                      <div key={idx} style={{border: '1px solid #e5e7eb', borderRadius: '8px', padding: '16px', marginBottom: '12px'}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px'}}>
                          <strong>{submission.studentName}</strong>
                          <span style={styles.badge(submission.grade !== null ? 'graded' : 'submitted')}>
                            {submission.grade !== null ? `Graded: ${submission.grade}/${assignment.maxScore}` : 'Pending Review'}
                          </span>
                        </div>
                        {submission.grade === null ? (
                          <>
                            <input
                              style={{...styles.input, marginBottom: '8px'}}
                              type="number"
                              placeholder={`Grade (out of ${assignment.maxScore})`}
                              value={gradeInput[`${assignment.id}-${idx}`] || ''}
                              onChange={(e) => setGradeInput({...gradeInput, [`${assignment.id}-${idx}`]: e.target.value})}
                            />
                            <textarea
                              style={styles.textarea}
                              placeholder="Feedback for student"
                              value={feedbackInput[`${assignment.id}-${idx}`] || ''}
                              onChange={(e) => setFeedbackInput({...feedbackInput, [`${assignment.id}-${idx}`]: e.target.value})}
                            />
                            <button style={styles.button} onClick={() => handleGradeSubmission(assignment.id, idx)}>
                              <Star size={18} />
                              Submit Grade
                            </button>
                          </>
                        ) : (
                          <div style={{background: '#f9fafb', padding: '12px', borderRadius: '8px'}}>
                            <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px'}}>
                              <MessageSquare size={16} color="#667eea" />
                              <strong style={{color: '#667eea'}}>Feedback:</strong>
                            </div>
                            <p style={{color: '#4b5563', margin: 0}}>{submission.feedback}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </>
        ) : (
          <>
            <div style={styles.grid}>
              <div style={styles.statsCard}>
                <FileText size={48} />
                <div>
                  <div style={styles.statNumber}>{studentSubmissions.length}</div>
                  <div style={styles.statLabel}>Total Assignments</div>
                </div>
              </div>
              <div style={{...styles.statsCard, background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}>
                <CheckCircle size={48} />
                <div>
                  <div style={styles.statNumber}>
                    {studentSubmissions.filter(s => s.submitted).length}
                  </div>
                  <div style={styles.statLabel}>Submitted</div>
                </div>
              </div>
              <div style={{...styles.statsCard, background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'}}>
                <Star size={48} />
                <div>
                  <div style={styles.statNumber}>
                    {studentSubmissions.filter(s => s.grade !== null).length > 0
                      ? Math.round(studentSubmissions.filter(s => s.grade !== null).reduce((acc, s) => acc + s.grade, 0) / studentSubmissions.filter(s => s.grade !== null).length)
                      : 0}
                  </div>
                  <div style={styles.statLabel}>Avg Grade</div>
                </div>
              </div>
            </div>

            {studentSubmissions.map(submission => (
              <div key={submission.id} style={styles.card}>
                <div style={styles.cardHeader}>
                  <div style={styles.cardTitle}>
                    <FileText size={20} color="#667eea" />
                    {submission.assignmentTitle}
                  </div>
                  <span style={styles.badge(submission.grade !== null ? 'graded' : submission.submitted ? 'submitted' : 'pending')}>
                    {submission.grade !== null ? `Grade: ${submission.grade}/100` : submission.submitted ? 'Submitted' : 'Not Submitted'}
                  </span>
                </div>
                
                {!submission.submitted ? (
                  <>
                    <div 
                      style={styles.fileUpload}
                      onClick={() => document.getElementById(`file-${submission.id}`).click()}
                    >
                      <Upload size={48} color="#667eea" style={{margin: '0 auto 12px'}} />
                      <p style={{color: '#667eea', fontWeight: '600'}}>
                        {selectedFile ? selectedFile.name : 'Click to upload your assignment'}
                      </p>
                      <input
                        id={`file-${submission.id}`}
                        type="file"
                        style={{display: 'none'}}
                        onChange={(e) => setSelectedFile(e.target.files[0])}
                      />
                    </div>
                    <button 
                      style={{...styles.button, marginTop: '12px'}} 
                      onClick={() => handleSubmitAssignment(submission.id)}
                      disabled={!selectedFile}
                    >
                      <CheckCircle size={18} />
                      Submit Assignment
                    </button>
                  </>
                ) : submission.grade !== null ? (
                  <div style={{background: '#f0f9ff', padding: '16px', borderRadius: '8px', border: '2px solid #bfdbfe'}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px'}}>
                      <Star size={20} color="#2563eb" />
                      <strong style={{color: '#1e40af'}}>Your Grade: {submission.grade}/100</strong>
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px'}}>
                      <MessageSquare size={16} color="#667eea" />
                      <strong style={{color: '#667eea'}}>Teacher Feedback:</strong>
                    </div>
                    <p style={{color: '#374151', margin: 0}}>{submission.feedback}</p>
                    <p style={{color: '#6b7280', fontSize: '12px', marginTop: '12px'}}>
                      Submitted on: {submission.submittedDate}
                    </p>
                  </div>
                ) : (
                  <div style={{background: '#fef3c7', padding: '16px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px'}}>
                    <Clock size={24} color="#92400e" />
                    <div>
                      <strong style={{color: '#92400e'}}>Submitted - Awaiting Grade</strong>
                      <p style={{color: '#78350f', margin: '4px 0 0', fontSize: '14px'}}>
                        Submitted on: {submission.submittedDate}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

// Minimal inline styles used by the component to avoid missing `styles` errors.
const styles = {
  container: { fontFamily: 'Inter, Arial, sans-serif', padding: '24px', background: '#f8fafc', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  logo: { display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: '#111827' },
  roleSwitch: { display: 'flex', gap: '8px' },
  roleButton: (active) => ({ display: 'flex', gap: '8px', alignItems: 'center', padding: '8px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer', background: active ? '#eef2ff' : 'transparent' }),
  mainContent: { maxWidth: 1100, margin: '0 auto' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '16px' },
  statsCard: { display: 'flex', gap: '12px', alignItems: 'center', padding: '16px', borderRadius: '12px', background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.03)' },
  statNumber: { fontSize: '20px', fontWeight: 700 },
  statLabel: { fontSize: '12px', color: '#6b7280' },
  card: { background: '#fff', padding: '16px', borderRadius: '12px', marginBottom: '12px' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' },
  cardTitle: { display: 'flex', gap: '8px', alignItems: 'center', fontWeight: 700, color: '#111827' },
  input: { width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #e5e7eb', marginBottom: '8px' },
  textarea: { width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #e5e7eb', minHeight: '80px', marginBottom: '8px' },
  button: { display: 'inline-flex', gap: '8px', alignItems: 'center', padding: '8px 12px', borderRadius: '8px', border: 'none', background: '#667eea', color: '#fff', cursor: 'pointer' },
  badge: (type) => ({ padding: '6px 10px', borderRadius: '999px', fontSize: '12px', background: type === 'graded' ? '#ecfccb' : type === 'submitted' ? '#e6f4ff' : '#fff7ed', color: '#065f46' }),
  fileUpload: { border: '2px dashed #e5e7eb', padding: '20px', borderRadius: '8px', textAlign: 'center', cursor: 'pointer', background: '#ffffff' }
};