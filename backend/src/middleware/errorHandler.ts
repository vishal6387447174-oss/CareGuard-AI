import { Request, Response, NextFunction } from 'express';

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  console.error('Error:', err.message);
  console.error(err.stack);

  res.status(500).json({
    success: false,
    error: 'An unexpected error occurred. Please try again.',
    ...(process.env.NODE_ENV === 'development' && { details: err.message }),
  });
}
