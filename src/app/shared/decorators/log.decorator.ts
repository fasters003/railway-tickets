export function EntityLogger(entityName: string) {
  return function <T extends { new (...args: any[]): {} }>(constructor: T) {
    return class extends constructor {
      createdAt = new Date().toISOString();

      constructor(...args: any[]) {
        super(...args);
        console.log(`[${entityName}] Создан экземпляр в ${this.createdAt}:`, this);
      }
    };
  };
}
