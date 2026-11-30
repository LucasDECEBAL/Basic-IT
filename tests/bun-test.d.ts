declare module "bun:test" {
  type TestFunction = () => void | Promise<void>;

  type AsyncAssertion = {
    toMatchObject(expected: Record<string, unknown>): Promise<void>;
    toThrow(message?: string): Promise<void>;
  };

  type Assertion = {
    rejects: AsyncAssertion;
    toBe(expected: unknown): void;
    toBeDefined(): void;
    toBeGreaterThanOrEqual(expected: number): void;
    toBeLessThan(expected: number): void;
    toBeLessThanOrEqual(expected: number): void;
    toEqual(expected: unknown): void;
    toHaveLength(expected: number): void;
  };

  export function afterAll(callback: TestFunction): void;
  export function afterEach(callback: TestFunction): void;
  export function beforeEach(callback: TestFunction): void;
  export function expect(actual: unknown): Assertion;
  export function test(name: string, callback: TestFunction): void;
}
