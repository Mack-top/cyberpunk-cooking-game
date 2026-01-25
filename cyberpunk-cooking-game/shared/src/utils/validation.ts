// 验证工具函数
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('密码长度至少8位');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('密码必须包含大写字母');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('密码必须包含小写字母');
  }
  
  if (!/\d/.test(password)) {
    errors.push('密码必须包含数字');
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('密码必须包含特殊字符');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validateRecipe = (recipe: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!recipe.name || recipe.name.trim().length === 0) {
    errors.push('菜谱名称不能为空');
  }
  
  if (!recipe.ingredients || recipe.ingredients.length === 0) {
    errors.push('菜谱必须包含至少一种食材');
  }
  
  if (!recipe.steps || recipe.steps.length === 0) {
    errors.push('菜谱必须包含至少一个步骤');
  }
  
  if (recipe.cookingTime <= 0) {
    errors.push('烹饪时间必须大于0');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validatePlayerData = (player: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!player.name || player.name.trim().length === 0) {
    errors.push('玩家名称不能为空');
  }
  
  if (player.level < 1) {
    errors.push('玩家等级必须大于0');
  }
  
  if (player.experience < 0) {
    errors.push('玩家经验不能为负数');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}; 