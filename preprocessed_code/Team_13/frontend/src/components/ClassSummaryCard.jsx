import React from 'react';
import { useNavigate } from 'react-router-dom';
const ClassSummaryCard = ({ classData }) => {
const navigate = useNavigate();
const handleViewQuestions = () => {
navigate(`/ta/class/${encodeURIComponent(classData.classtopic)}/${classData.tid}`);
};
const formatDate = (dateString) => {
const date = new Date(dateString);
return date.toLocaleDateString('en-US', {
year: 'numeric',
month: 'long',
day: 'numeric',
hour: '2-digit',
minute: '2-digit'
});
};
const getStatusColor = () => {
if (classData.unansweredQuestions === 0) return '#10b981';
if (classData.unansweredQuestions <= 2) return '#f59e0b';
return '#ef4444';
};
return (
<div className="card">
<div style={{ marginBottom: '15px' }}>
<h3 style={{
fontSize: '18px',
fontWeight: '600',
color: '#1f2937',
marginBottom: '8px'
}}>
{classData.classtopic}
</h3>
<p style={{
color: '#6b7280',
fontSize: '14px',
marginBottom: '5px'
}}>
Teacher ID: {classData.tid}
</p>
<p style={{
color: '#9ca3af',
fontSize: '12px',
marginBottom: '15px'
}}>
{formatDate(classData.timestamp)}
</p>
<div style={{
display: 'flex',
justifyContent: 'space-between',
alignItems: 'center',
padding: '10px',
backgroundColor: '#f9fafb',
borderRadius: '8px',
marginBottom: '10px'
}}>
{}
</div>
</div>
<button
className="btn btn-primary"
onClick={handleViewQuestions}
style={{ width: '100%' }}
>
View Doubts
</button>
</div>
);
};
export default ClassSummaryCard;