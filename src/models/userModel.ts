import { ConfigModel } from './configModel';

class UserModel {
  private users: any[] = [];
  private configModel: ConfigModel;

  constructor() {
    this.configModel = new ConfigModel();
  }

  addUser(user: any) {
    this.users.push(user);
    return user;
  }

  getUser(id: number) {
    return this.users.find(u => u.id === id);
  }

  getAllUsers() {
    return this.users;
  }

  updateUser(user: any) {
    const index = this.users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      this.users[index] = user;
    }
    return user;
  }

  // 循环依赖 - 这里调用了ConfigModel
  getUserWithConfig(id: number) {
    const user = this.getUser(id);
    if (user) {
      const config = this.configModel.getConfig(id);
      return { ...user, config };
    }
    return null;
  }
}

export { UserModel };