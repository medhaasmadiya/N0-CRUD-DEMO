import { CreateUserInput, UpdateUserInput } from "../types/user.types";
import { UserModel } from "../models/user.model";

class UserService {
  private users: UserModel[] = [];
  private nextId = 1;

  async createUser(payload: CreateUserInput): Promise<UserModel> {
    const newUser: UserModel = {
      id: this.nextId++,
      name: payload.name,
      email: payload.email,
    };

    this.users.push(newUser);
    return newUser;
  }

  async getAllUsers(): Promise<UserModel[]> {
    return this.users;
  }

  async getUserById(id: number): Promise<UserModel | null> {
    const user = this.users.find((item) => item.id === id);
    return user ?? null;
  }

  async updateUser(id: number, payload: UpdateUserInput): Promise<UserModel | null> {
    const user = this.users.find((item) => item.id === id);

    if (!user) {
      return null;
    }

    if (payload.name !== undefined) {
      user.name = payload.name;
    }

    if (payload.email !== undefined) {
      user.email = payload.email;
    }

    return user;
  }

  async deleteUser(id: number): Promise<boolean> {
    const index = this.users.findIndex((item) => item.id === id);

    if (index === -1) {
      return false;
    }

    this.users.splice(index, 1);
    return true;
  }
}

export const userService = new UserService();