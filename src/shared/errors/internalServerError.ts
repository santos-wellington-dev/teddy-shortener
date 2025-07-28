import AppError from './appError';

export default class InternalServerError extends AppError {
  constructor(message: string) {
    super(message, 500, 'Internal Server Error');
  }
}
