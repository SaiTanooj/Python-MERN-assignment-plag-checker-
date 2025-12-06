import { get, post, put, del } from "./api";
export const getCourses = () => {
return get("/courses");
};
export const getCourse = (courseId) => {
return get(`/courses/${courseId}`);
};
export const createCourse = (courseData) => {
return post("/courses", courseData);
};
export const updateCourse = (courseId, courseData) => {
return put(`/courses/${courseId}`, courseData);
};
export const deleteCourse = (courseId) => {
return del(`/courses/${courseId}`);
};