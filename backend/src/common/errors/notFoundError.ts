export default class NotFoundError extends Error {
  status: number = 404;

  constructor(message: string = "Not Found") {
    super(message);

    Object.setPrototypeOf(this, NotFoundError.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}
