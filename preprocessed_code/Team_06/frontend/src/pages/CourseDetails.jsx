import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Lecture from "../components/Lecture.jsx";
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Plus, X, Calendar, Clock, User } from "lucide-react";
import { useSelector } from "react-redux";
import axios from "axios";
import Navbar from "../components/Navbar.jsx";
import Loading from "../components/Loading.jsx";
const CourseDetails = () => {
const { id } = useParams();
const navigate = useNavigate();
const currentUser = useSelector((state) => state.user);
const course = useSelector((state) => state.course);
const [lectures, setLectures] = useState([]);
const [loading, setLoading] = useState(true);
useEffect(() => {
const fetchLectures = async () => {
try {
setLoading(true);
const response = await axios({
method: 'GET',
url: `http:
headers: {
'Authorization': `Bearer ${currentUser.token}`,
'Content-Type': 'application/json'
}
});
const data = response.data;
console.log(data);
setLectures(data);
console.log(course)
} catch (error) {
console.error("Error fetching lectures:", error);
}
finally{
setLoading(false);
}
};
fetchLectures();
}, [])
const [showAddLectureModal, setShowAddLectureModal] = useState(false);
const [isSubmitting, setIsSubmitting] = useState(false);
const [newLecture, setNewLecture] = useState({
name: "",
date: "",
duration: "",
description: ""
});
const canAddLectures = currentUser.role === "instructor";
const onBackClick = () => {
navigate('/');
};
const handleInputChange = (e) => {
const { name, value } = e.target;
setNewLecture(prev => ({
...prev,
[name]: value
}));
};
const handleAddLecture = async (e) => {
e.preventDefault();
if (!newLecture.name || !newLecture.date) {
alert("Please fill in all required fields");
return;
}
setIsSubmitting(true);
try {
const response = await axios({
method: 'POST',
url: `http:
headers: {
'Authorization': `Bearer ${currentUser.token}`,
'Content-Type': 'application/json'
},
data: {
name: newLecture.name,
lectureDate: newLecture.date,
}
})
const createdLecture = response.data;
setLectures(prev => [...prev, createdLecture]);
setNewLecture({ name: ""});
setShowAddLectureModal(false);
} catch (error) {
console.error('Error creating lecture:', error);
alert("Failed to create lecture. Please try again.");
} finally {
setIsSubmitting(false);
}
};
const closeModal = () => {
setShowAddLectureModal(false);
setNewLecture({ name: ""});
};
const getTodayDate = () => {
return new Date().toISOString().split('T')[0];
};
return (
<div className="min-h-screen bg-gray-50">
{}
<Navbar />
{loading ? <Loading />:
<>
{}
<div className="bg-white">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="flex items-center justify-between">
<div className="flex items-center">
{}
<div>
<h1 className="text-3xl font-bold text-gray-900">{course?.name}</h1>
<p className="text-gray-600 mt-1">Instructor: {course?.instructor_name}</p>
</div>
</div>
{}
{canAddLectures && (
<button
onClick={() => setShowAddLectureModal(true)}
className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
>
<Plus className="w-4 h-4 mr-2" />
Add Lecture
</button>
)}
</div>
</div>
</div>
{}
<main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
<div className="mb-6">
<h2 className="text-2xl font-semibold text-gray-900 mb-2">Course Lectures</h2>
<p className="text-gray-600">
{canAddLectures
? "Manage your course lectures and click on any lecture to view questions"
: "Click on any lecture to view questions asked by students"
}
</p>
</div>
{}
<div className="space-y-4">
{lectures.length > 0 ? (
lectures.map((lecture) => (
<Lecture
key={lecture._id}
lecture={lecture}
onLectureClick={(lectureId) => {
navigate(`/courses/${id}/lectures/${lectureId}`);
}}
canEdit={canAddLectures}
/>
))
) : (
<div className="text-center py-16">
<div className="text-gray-400 text-6xl mb-4">📹</div>
<h3 className="text-xl font-semibold text-gray-900 mb-2">No lectures available</h3>
<p className="text-gray-600 mb-6">
{canAddLectures
? "Start by adding your first lecture to this course."
: "Lectures will be added soon. Check back later!"
}
</p>
{canAddLectures && (
<button
onClick={() => setShowAddLectureModal(true)}
className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
>
Add First Lecture
</button>
)}
</div>
)}
</div>
</main>
{}
{showAddLectureModal && (
<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
<div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
{}
<div className="flex items-center justify-between p-6 border-b border-gray-200">
<h3 className="text-lg font-semibold text-gray-900">Add New Lecture</h3>
<button
onClick={closeModal}
className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
>
<X className="w-6 h-6" />
</button>
</div>
{}
<form onSubmit={handleAddLecture} className="p-6 space-y-4">
{}
<div>
<label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
Lecture Name *
</label>
<input
type="text"
id="name"
name="name"
value={newLecture.name}
onChange={handleInputChange}
placeholder="e.g., Introduction to React Hooks"
className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
required
/>
</div>
Date
<div>
<label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
<Calendar className="w-4 h-4 inline mr-1" />
Lecture Date *
</label>
<input
type="date"
id="date"
name="date"
value={newLecture.date}
onChange={handleInputChange}
min={getTodayDate()}
className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
required
/>
</div>
{}
{}
{}
{}
{}
<div className="flex items-center justify-end space-x-3 pt-4">
<button
type="button"
onClick={closeModal}
className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors duration-200"
>
Cancel
</button>
<button
type="submit"
disabled={isSubmitting}
className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
>
{isSubmitting ? (
<>
<div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
Creating...
</>
) : (
<>
<Plus className="w-4 h-4 mr-2" />
Add Lecture
</>
)}
</button>
</div>
</form>
</div>
</div>
)};
</>
}
</div>
);
};
export default CourseDetails;