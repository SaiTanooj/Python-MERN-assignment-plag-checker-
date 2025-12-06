import { get, post, put, del } from "./api";
export const postQuestion = (questionData) => {
return post("/questions", questionData);
};
export const getSessionQuestions = (sessionId, params = {}) => {
const queryParams = new URLSearchParams(params).toString();
const url = `/questions/session/${sessionId}${
queryParams ? `?${queryParams}` : ""
}`;
return get(url);
};
export const getSessionQuestionsByStudent = (sessionId, params = {}) => {
const queryParams = new URLSearchParams(params).toString();
const url = `/questions/session/${sessionId}/by-student${
queryParams ? `?${queryParams}` : ""
}`;
return get(url);
};
export const updateQuestionStatus = (questionId, statusData) => {
return put(`/questions/${questionId}/status`, statusData);
};
export const deleteQuestion = (questionId) => {
return del(`/questions/${questionId}`);
};
export const markQuestionAnswered = (questionId) => {
return updateQuestionStatus(questionId, { action: "mark_answered" });
};
export const markQuestionImportant = (questionId) => {
return updateQuestionStatus(questionId, { action: "mark_important" });
};
export const toggleQuestionAnswered = (questionId) => {
return updateQuestionStatus(questionId, { action: "toggle_answered" });
};
export const toggleQuestionImportant = (questionId) => {
return updateQuestionStatus(questionId, { action: "toggle_important" });
};
const questionService = {
createQuestion: postQuestion,
postQuestion,
getQuestionsBySession: getSessionQuestions,
getSessionQuestions,
getSessionQuestionsByStudent,
updateQuestionStatus,
deleteQuestion,
markQuestionAnswered,
markQuestionImportant,
toggleQuestionAnswered,
toggleQuestionImportant,
};
export default questionService;