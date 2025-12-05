import { ConfigModel } from '../models/configModel';
import { validateConfig } from '../utils/validation';

class ConfigController {
  private configModel: ConfigModel;

  constructor() {
    this.configModel = new ConfigModel();
  }

  // 上帝类倾向 - 做太多事情
  saveConfig(userId: number, config: any) {
    // 验证配置
    const validationResult = validateConfig(config);
    if (!validationResult.valid) {
      throw new Error(`Invalid config: ${validationResult.errors.join(', ')}`);
    }
    
    // 检查用户是否存在
    // 注意：这里直接访问UserModel，但没有导入
    const userExists = true; // 这里应该有用户检查逻辑
    
    if (!userExists) {
      throw new Error('User does not exist');
    }
    
    // 保存配置
    const savedConfig = this.configModel.saveConfig(userId, config);
    
    // 记录日志
    console.log(`Config saved for user ${userId}`);
    
    // 发送通知（如果有变化）
    if (this.hasSignificantChanges(config)) {
      this.sendConfigChangeNotification(userId);
    }
    
    return savedConfig;
  }

  getUserConfig(userId: number) {
    return this.configModel.getConfig(userId);
  }

  // 私有方法，但逻辑复杂
  private hasSignificantChanges(config: any): boolean {
    // 复杂的变化检测逻辑
    const oldConfig = this.configModel.getConfig(config.userId);
    
    if (!oldConfig) return true;
    
    const significantKeys = ['theme', 'language', 'notifications'];
    
    for (const key of significantKeys) {
      if (config[key] !== oldConfig[key]) {
        return true;
      }
    }
    
    return false;
  }

  // 私有方法
  private sendConfigChangeNotification(userId: number): void {
    // 发送通知的逻辑
    console.log(`Notification sent to user ${userId}`);
  }
}

export default ConfigController;