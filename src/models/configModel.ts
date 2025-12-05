import { UserModel } from './userModel';

class ConfigModel {
  private configs: Map<number, any> = new Map();
  private userModel: UserModel;

  constructor() {
    this.userModel = new UserModel(); // 循环依赖
  }

  saveConfig(userId: number, config: any) {
    config.userId = userId;
    config.updatedAt = new Date();
    this.configs.set(userId, config);
    return config;
  }

  getConfig(userId: number) {
    return this.configs.get(userId);
  }

  // 循环依赖 - 这里调用了UserModel
  validateUserConfig(userId: number, config: any) {
    const user = this.userModel.getUser(userId);
    if (!user) {
      throw new Error('User not found');
    }
    
    // 验证逻辑
    if (config.theme && !['light', 'dark', 'auto'].includes(config.theme)) {
      return false;
    }
    
    return true;
  }
}

export { ConfigModel };