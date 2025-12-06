import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { selectCurrentUser } from '../features/authSlice';
import QuestionForm from '../components/QuestionForm';
import QuestionCard from '../components/QuestionCard';
import FilterControls from '../components/FilterControls';
const ClassroomPage = () => {
const { classId } = useParams();
const user = useSelector(selectCurrentUser);
const [questions, setQuestions] = useState([]);
const [filter, setFilter] = useState('');
const [error, setError] = useState('');
const [submissionMessage, setSubmissionMessage] = useState('');
const fetchQuestions = useCallback(async () => {
if (user.role !== 'teacher') return;
try {
const config = {
headers: { Authorization: `Bearer ${user.token}` },
params: { status: filter || undefined },
};
const { data } = await axios.get(`http:
setQuestions(data);
} catch (err) {
setError('Failed to fetch questions. You may not have permission.');
}
}, [classId, user.token, user.role, filter]);
useEffect(() => {
fetchQuestions();
}, [fetchQuestions]);
const handleClearAll = async () => {
if (window.confirm("Are you sure you want to delete all questions in this class? This cannot be undone.")) {
try {
const config = { headers: { Authorization: `Bearer ${user.token}` } };
await axios.delete(`http:
fetchQuestions();
} catch (err) {
alert('Failed to clear questions.');
}
}
};
const handleQuestionSubmit = async (text) => {
setSubmissionMessage('');
setError('');
try {
const config = { headers: { Authorization: `Bearer ${user.token}` } };
await axios.post(`http:
setSubmissionMessage('Your question has been submitted successfully!');
if (user.role === 'teacher') {
fetchQuestions();
}
} catch (err) {
setError(err.response?.data?.message || 'Failed to post question.');
}
};
const handleStatusChange = async (questionId, status) => {
try {
const config = { headers: { Authorization: `Bearer ${user.token}` } };
await axios.patch(`http:
fetchQuestions();
} catch (err) {
alert('Failed to update status.');
}
};
return (
<div className="classroom-grid">
<div className="classroom-main">
<h2>Classroom Q&A</h2>
{error && <p className="error-message">{error}</p>}
{user.role === 'student' && (
<>
<QuestionForm onSubmit={handleQuestionSubmit} />
{submissionMessage && <p className="success-message">{submissionMessage}</p>}
</>
)}
{user.role === 'teacher' && (
<div className="question-board">
{questions.length > 0 ? (
questions.map((q) => (
<QuestionCard
key={q._id}
question={q}
user={user}
onStatusChange={handleStatusChange}
/>
))
) : (
<p>No questions match the current filter.</p>
)}
</div>
)}
</div>
{user.role === 'teacher' && (
<aside className="classroom-sidebar">
<FilterControls setFilter={setFilter} onClear={handleClearAll} />
</aside>
)}
</div>
);
};
export default ClassroomPage;