export class ApplicationModel {
  private readonly name = "HoneyMoney";
  private readonly version = "1.0.0";

  getName(): string {
    return this.name;
  }

  getVersion(): string {
    return this.version;
  }
}
