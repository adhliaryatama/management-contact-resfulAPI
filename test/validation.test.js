import { validate } from '../src/validation/validation.js';
import { registerUserValidation } from '../src/validation/user-validation.js';
import { ResponseError } from '../src/error/response-error.js';

describe('User Validation - SUCCESS', () => {
  it('should return value if request is valid', () => {
    const request = {
      username: 'adhli',
      password: 'secret123',
      name: 'Adhli',
    };
    const result = validate(registerUserValidation, request);

    expect(result).toBeDefined();
    expect(result.username).toBe('adhli');
    expect(result.password).toBe('secret123');
    expect(result.name).toBe('Adhli');
  });
});

describe('User Validation - FAILED', () => {
  it('should throw ResponseError if request is empty', () => {
    const request = {
      username: '',
      password: '',
      name: '',
    };

    expect(() => {
      validate(registerUserValidation, request);
    }).toThrow(ResponseError);
  });
});
