export abstract class User {
  // Accessible everywhere
  public userId: string;
  public name: string;

  // Accessible within User and subclasses (Customer, Admin)
  protected email: string;

  // Accessible only within User
  private lastLoginAt: Date | null = null;

  constructor(userId: string, name: string, email: string) {
    this.userId = userId;
    this.name = name;
    this.email = email;
  }

  public login(): void {
    this.lastLoginAt = new Date();
    console.log(`${this.name} (${this.email}) logged in at ${this.lastLoginAt.toISOString()}.`);
  }

  public getLastLoginStatus(): string {
    return this.lastLoginAt
      ? `Last login recorded at ${this.lastLoginAt.toISOString()}`
      : "User has not logged in yet.";
  }

  // Enforces role-specific display in subclasses
  public abstract displayRole(): void;
}