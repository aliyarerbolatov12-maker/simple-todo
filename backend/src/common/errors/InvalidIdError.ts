export default class InvalidIdError extends Error {
  status: number = 400;

  constructor(message: string = "Invalid id Error") {
    super(message);

    Object.setPrototypeOf(this, InvalidIdError.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}
