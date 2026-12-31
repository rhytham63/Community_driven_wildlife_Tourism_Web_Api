import { validate } from "class-validator";
import { plainToInstance } from "class-transformer";
import type { Resolver } from "react-hook-form";

export function classValidatorResolver<T extends object>(
  dtoClass: new (...args: any[]) => T
): Resolver<T> {
  return async (data) => {
    const instance = plainToInstance(dtoClass, data);
    const errors = await validate(instance);

    if (errors.length > 0) {
      const fieldErrors: Record<string, string> = {};
      errors.forEach((error) => {
        if (error.constraints) {
          Object.entries(error.constraints).forEach(([key, message]) => {
            fieldErrors[error.property || key] = message;
          });
        }
      });
      return {
        values: {},
        errors: fieldErrors as any,
      };
    }

    return {
      values: data,
      errors: {},
    };
  };
}
