import { createSlice } from '@reduxjs/toolkit';
const initialState = {
user: null,
isAuthenticated: false,
loading: false,
error: null,
};
const authSlice = createSlice({
name: 'auth',
initialState,
reducers: {
loginStart(state) {
state.loading = true;
state.error = null;
},
loginSuccess(state, action) {
state.user = action.payload;
state.isAuthenticated = true;
state.loading = false;
},
loginFailure(state, action) {
state.error = action.payload;
state.loading = false;
},
logout(state) {
state.user = null;
state.isAuthenticated = false;
},
setActiveClass(state, action) {
if (state.user) {
state.user.activeClass = action.payload;
}
},
},
});
export const { loginStart, loginSuccess, loginFailure, logout, setActiveClass } = authSlice.actions;
export default authSlice.reducer;