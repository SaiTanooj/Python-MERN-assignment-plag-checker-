import {React, useEffect, useState} from 'react';
import Course from '../components/Course.jsx';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import Navbar from '../components/Navbar.jsx';
import Loading from '../components/Loading.jsx';
const Home = () => {
const [enrolledCourses, setEnrolledCourses] = useState([]);
const user = useSelector((state) => state.user);
const [loading, setLoading] = useState(true);
useEffect(() => {
console.log(user);
}, [user]);
useEffect(() => {
if(!user._id) return;
const fetchEnrolledCourses = async () => {
try {
setLoading(true);
const response = await axios({
method: 'GET',
url: `http:
headers: {
'Authorization': `Bearer ${user.token}`,
'Content-Type': 'application/json'
}
});
const data = response.data;
console.log(data);
setEnrolledCourses(data);
} catch (error) {
console.error('Error fetching enrolled courses:', error);
}
finally{
setLoading(false);
}
};
fetchEnrolledCourses();
}, [user]);
return (
<div className="min-h-screen bg-gray-50">
{}
<Navbar />
{loading ? <Loading /> :
<>
<div className="bg-white ">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="flex justify-between items-center">
<div>
<h1 className="text-3xl font-bold text-gray-900">My Courses</h1>
<p className="text-gray-600 mt-1">Continue your learning journey</p>
</div>
<div className="text-sm text-gray-500">
{enrolledCourses.length} courses enrolled
</div>
</div>
</div>
</div>
{}
<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
{enrolledCourses.map((course) => (
<Course key={course._id} course={course} />
))}
</div>
{}
{enrolledCourses.length === 0 && (
<div className="text-center py-16">
<div className="text-gray-400 text-6xl mb-4">📚</div>
<h3 className="text-xl font-semibold text-gray-900 mb-2">No courses enrolled yet</h3>
{}
</div>
)}
</main>
</>
}
</div>
);
};
export default Home;