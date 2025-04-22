import { postAction, getAction, deleteAction, putAction } from "./manage"

// 增
export const addPatient = (param) => postAction("/patient/add", param)

// 查
export const getPatient = (id) => getAction("/patient/get/" + id, null)

// 删
export const deletePatient = (id) => deleteAction("/patient/delete/" + id, null)

// 改
export const updatePatient = (id, param) => putAction("/patient/update/" + id, param)