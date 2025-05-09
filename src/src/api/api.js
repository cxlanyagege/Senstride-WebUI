import { postAction, getAction, deleteAction, putAction } from "./manage"
import { mockGetUserProfile, mockUpdateUserProfile, mockLogin, mockRegister } from "./mockBackend"

// 增
export const addPatient = (param) => postAction("/patient/add", param)

// 查
export const getPatient = (id) => getAction("/patient/get/" + id, null)

// 删
export const deletePatient = (id) => deleteAction("/patient/delete/" + id, null)

// 改
export const updatePatient = (id, param) => putAction("/patient/update/" + id, param)

// 用户登录注册接口
export const login = (data) => mockLogin(data)
export const register = (data) => mockRegister(data)

// 用户资料接口
export const getUserProfile = (email) => mockGetUserProfile(email)
export const updateUserProfile = (email, data) => mockUpdateUserProfile(email, data)