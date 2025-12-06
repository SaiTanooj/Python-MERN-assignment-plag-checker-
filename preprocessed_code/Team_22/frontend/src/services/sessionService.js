import { get, post, put } from "./api";
export const getSessionQuestions = (sessionId, params = {}) => {
const queryParams = new URLSearchParams(params).toString();
const url = `/sessions/${sessionId}/questions${queryParams ? `?${queryParams}` : ""}`;
return get(url);
};
export const getSessionQuestionsByStudent = (sessionId, params = {}) => {
const queryParams = new URLSearchParams(params).toString();
const url = `/sessions/${sessionId}/questions/by-student${queryParams ? `?${queryParams}` : ""}`;
return get(url);
};
export const createSession = (sessionData) => {
return post("/sessions", sessionData);
};
export const getSession = (sessionId) => {
return get(`/sessions/${sessionId}`);
};
export const endSession = (sessionId) => {
return put(`/sessions/${sessionId}/end`, {});
};
export const getCourseSessions = (courseId, params = {}) => {
const queryParams = new URLSearchParams(params).toString();
const url = `/sessions/course/${courseId}${
queryParams ? `?${queryParams}` : ""
}`;
return get(url);
};
export const getActiveCourseSession = (courseId) => {
return get(`/sessions/course/${courseId}/active`);
};
export const getSessionById = (sessionId) => {
return getSession(sessionId);
};
const sessionService = {
createSession,
getSession,
getSessionById,
endSession,
getCourseSessions,
getActiveCourseSession,
getSessionQuestions,
getSessionQuestionsByStudent,
};
export default sessionService;