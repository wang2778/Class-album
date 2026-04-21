import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// 预定义用户列表
const predefinedUsers = [
  '王泽恒', '张舒源', '武川皓', '赵洋', '高新杰', '李浩扬', '孙帆', '高悦杰', 
  '刘哲源', '白志宏', '高渊', '魏梓越', '景路程', '王柯雅', '贾浩宇', '李子轩', 
  '刘镇尧', '李德荣', '李东阳', '薛景文', '渠鹏祥', '李雨佳', '李泓廷', '魏晨宇', 
  '岳家伟', '侯进舟', '闫星坤', '冯文佩', '高梓扬', '刘兴胜', '付轩宇', '张国政', 
  '王佩朵', '韩璐', '高子钠', '马鑫', '王彪', '冯娜', '高嘉颐', '师宇', '李佩翼', 
  '刘宇彤', '侯忱佶', '续斐然', '张钰坤', '于国庆', '温瑞圆', '张凯乐', '杨雅淇', 
  '李宇翔', '崔书豪', '张思羽', '李恒锐', '于思洋', '宋林浩', '王鹏博', '韩宇婷', 
  '王煜林', '宋毅', '冯国光', '张国梁', '任晓龙', '武建', '弓军军', '冯旭连'
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    // 管理员验证
    if (username === '王泽恒' && password === '622622') {
      const adminUser = { username, isAdmin: true };
      setUser(adminUser);
      localStorage.setItem('currentUser', JSON.stringify(adminUser));
      return true;
    }
    
    // 普通用户验证
    if (predefinedUsers.includes(username) && password === '123456') {
      const normalUser = { username, isAdmin: false };
      setUser(normalUser);
      localStorage.setItem('currentUser', JSON.stringify(normalUser));
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const updatePassword = (newPassword) => {
    // 这里可以实现密码更新逻辑
    return true;
  };

  const value = {
    user,
    login,
    logout,
    updatePassword,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
