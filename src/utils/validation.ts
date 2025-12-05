// 验证函数
export function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// 重复的验证逻辑 - 与控制器中的逻辑重复
export function validatePassword(password: string): boolean {
  return password ? password.length >= 6 : false;
}

// 重复的验证逻辑
export function validateAge(age: number): boolean {
  return age >= 0 && age <= 150;
}

// 复杂的验证函数
export function validateConfig(config: any): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (!config) {
    errors.push('Config is required');
  }
  
  if (config.theme && !['light', 'dark', 'auto'].includes(config.theme)) {
    errors.push('Invalid theme');
  }
  
  if (config.language && typeof config.language !== 'string') {
    errors.push('Invalid language');
  }
  
  if (config.notifications && typeof config.notifications !== 'object') {
    errors.push('Invalid notifications config');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}