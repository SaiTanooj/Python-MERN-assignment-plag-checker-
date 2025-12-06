import axios from 'axios';
const API_BASE_URL = 'http:
export const getTAInfo = async (taid) => {
try {
const response = await axios.get(`${API_BASE_URL}/ta/${taid}`);
return response.data;
} catch (error) {
console.error('Error fetching TA info:', error);
throw error;
}
};
export const getTeacherClasses = async (tid) => {
try {
const response = await axios.get(`${API_BASE_URL}/classes/teacher/${tid}`);
return response.data;
} catch (error) {
console.error('Error fetching teacher classes:', error);
throw error;
}
};
export const getAllDoubts = async () => {
try {
const response = await axios.get(`${API_BASE_URL}/doubts`);
return response.data;
} catch (error) {
console.error('Error fetching doubts:', error);
throw error;
}
};
export const getClassQuestions = async (classtopic, tid) => {
try {
const doubts = await getAllDoubts();
const questions = doubts.filter(doubt =>
doubt.classtopic === classtopic && doubt.tid === tid
);
return questions;
} catch (error) {
console.error('Error fetching class questions:', error);
throw error;
}
};
export const updateQuestionStatus = (questionId, status) => {
return new Promise((resolve) => {
setTimeout(() => {
console.log(`Question ${questionId} status updated to ${status}`);
resolve({ success: true, questionId, status });
}, 200);
});
};