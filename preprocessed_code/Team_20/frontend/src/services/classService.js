import api from './api';
export const classService = {
createClass: async (classData) => {
try {
const response = await api.post('/teacher/createClass', {
title: classData.title
});
return {
success: true,
data: {
id: response.data.data._id,
title: response.data.data.title || 'Untitled Class',
accessCode: response.data.data.accessCode,
teacher: response.data.data.teacher,
status: response.data.data.status,
createdAt: response.data.data.createdAt
},
message: response.data.message
};
} catch (error) {
return {
success: false,
message: error.response?.data?.message || 'Failed to create class'
};
}
},
getActiveClasses: async () => {
try {
const response = await api.get('/student/getAllActiveClasses');
return {
success: true,
data: response.data.data.map(cls => ({
id: cls._id,
title: cls.title || 'Untitled Class',
accessCode: cls.accessCode,
teacher: cls.teacher,
status: cls.status,
createdAt: cls.createdAt
}))
};
} catch (error) {
return {
success: false,
message: error.response?.data?.message || 'Failed to fetch classes',
data: []
};
}
},
getTeacherClasses: async () => {
try {
const response = await api.get('/teacher/getTeacherClasses');
return {
success: true,
data: response.data.data.map(cls => ({
id: cls._id,
title: cls.title || 'Untitled Class',
accessCode: cls.accessCode,
teacher: cls.teacher,
status: cls.status,
createdAt: cls.createdAt
}))
};
} catch (error) {
return {
success: false,
message: error.response?.data?.message || 'Failed to fetch teacher classes from API',
data: []
};
}
},
joinClass: async (classId, accessCode) => {
try {
const response = await api.post('/student/joinClass', {
classId: classId,
accessCode: accessCode
});
return {
success: true,
data: response.data.data,
message: response.data.message
};
} catch (error) {
return {
success: false,
message: error.response?.data?.message || 'Failed to join/access class'
};
}
},
getClassById: async (classId) => {
try {
return {
success: true,
data: {
id: classId,
title: 'Class',
accessCode: 'ABC123',
status: 'active'
}
};
} catch (error) {
return {
success: false,
message: 'Failed to fetch class details'
};
}
},
endClass: async (classId) => {
try {
const response = await api.post('/teacher/endClass', { classId });
return {
success: true,
data: response.data.data,
message: response.data.message
};
} catch (error) {
return {
success: false,
message: error.response?.data?.message || 'Failed to end class'
};
}
}
};