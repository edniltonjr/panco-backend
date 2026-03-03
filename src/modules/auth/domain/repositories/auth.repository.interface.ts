export interface IAuthRepository {
  findUserByEmail(email: string): Promise<any>;
}
