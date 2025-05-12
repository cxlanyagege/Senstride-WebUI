import { getUserProfile as getProfile, updateUserProfile as updateProfile } from './api';

// 使用api.js中的函数获取用户个人资料
export const getUserProfile = (email) => {
  // 如果没有提供email，尝试从localStorage获取当前用户email
  const currentEmail = email || localStorage.getItem('currentUserEmail') || 'isabella@gmail.com';
  return getProfile(currentEmail);
};

// 更新用户个人资料的函数
export const updateUserProfile = (email, profileData) => {
  const currentEmail = email || localStorage.getItem('currentUserEmail') || 'isabella@gmail.com';
  return updateProfile(currentEmail, profileData);
};