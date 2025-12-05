import { UserModel } from '../models/userModel';
import { validateEmail } from '../utils/validation';

class UserController {
  private userModel: UserModel;

  constructor() {
    this.userModel = new UserModel();
  }

  // 长方法示例
  createUser(name: string, email: string, password: string, age: number, address: string, phone: string) {
    if (!name || name.trim() === '') {
      throw new Error('Name is required');
    }
    
    if (!validateEmail(email)) {
      throw new Error('Invalid email format');
    }
    
    if (!password || password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }
    
    if (age < 0 || age > 150) {
      throw new Error('Invalid age');
    }
    
    if (!address || address.trim() === '') {
      throw new Error('Address is required');
    }
    
    if (!phone || !/^\d{10,15}$/.test(phone)) {
      throw new Error('Invalid phone number');
    }
    
    const user = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      password: password,
      age: age,
      address: address.trim(),
      phone: phone.trim(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    this.userModel.addUser(user);
    
    console.log(`User created: ${user.id} - ${user.name}`);
    
    return user;
  }

  // 重复的验证逻辑
  updateUser(id: number, updates: any) {
    const user = this.userModel.getUser(id);
    if (!user) {
      throw new Error('User not found');
    }
    
    if (updates.email && !validateEmail(updates.email)) {
      throw new Error('Invalid email format');
    }
    
    if (updates.password && updates.password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }
    
    if (updates.age && (updates.age < 0 || updates.age > 150)) {
      throw new Error('Invalid age');
    }
    
    if (updates.phone && !/^\d{10,15}$/.test(updates.phone)) {
      throw new Error('Invalid phone number');
    }
    
    Object.assign(user, updates);
    user.updatedAt = new Date();
    
    this.userModel.updateUser(user);
    
    return user;
  }

  getUser(id: number) {
    return this.userModel.getUser(id);
  }

  getAllUsers() {
    return this.userModel.getAllUsers();
  }
}

export default UserController;