import { createSlice } from '@reduxjs/toolkit';
const initialState = {
name: 'Student User',
role: 'student',
id: 'stu104',
email: 'student@example.com',
isAuthenticated: true,
};
const userSlice = createSlice({
name: 'user',
initialState,
reducers: {
setUser: (state, action) => {
return { ...state, ...action.payload };
},
updateUserRole: (state, action) => {
state.role = action.payload;
},
setAuthentication: (state, action) => {
state.isAuthenticated = action.payload;
},
clearUser: () => {
return {
name: '',
role: 'student',
id: '',
email: '',
isAuthenticated: false,
};
},
},
});
export const { setUser, updateUserRole, setAuthentication, clearUser } = userSlice.actions;
export default userSlice.reducer;