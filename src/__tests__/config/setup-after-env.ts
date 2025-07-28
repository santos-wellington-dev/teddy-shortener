import 'reflect-metadata';

jest.setTimeout(10000);

global.fetch = jest.fn();

afterEach(() => {
  jest.clearAllMocks();
});

afterAll(() => {
  jest.restoreAllMocks();
});
