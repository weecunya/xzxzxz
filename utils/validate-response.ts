import { ProductSchema } from "../schemas/product.schema";
import { PaymentSchema } from "../schemas/unions";

import { response1,
       response2,
       response3 } from "../fixtures/product-responses";
import { bankPayment,
       cardPayment,
       invalidCardPayment,
       paypalPayment} from "../fixtures/payments-responses";

import { z } from "zod";


export function validateResponse<T extends z.ZodType> (
  schema: T,
  response: unknown
): z.output<T> {
  
  const result = schema.safeParse(response);
  if (!result.success){
    const errors = result.error.issues.map(issue => ({
      path: issue.path.join('.'),
      message: issue.message
    }));

    throw new Error (
      `API contract validation failed:\n${JSON.stringify(errors, null, 2)}`
    );
  }
  return result.data;  
}


console.log(validateResponse(ProductSchema, response1))
console.log(validateResponse(ProductSchema, response2))
console.log(validateResponse(ProductSchema, response3))

console.log(validateResponse(PaymentSchema, bankPayment))
console.log(validateResponse(PaymentSchema, cardPayment))
console.log(validateResponse(PaymentSchema, paypalPayment))
console.log(validateResponse(PaymentSchema, invalidCardPayment))

