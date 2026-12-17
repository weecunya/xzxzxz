import * as z from "zod";

import { response1,
       response2,
       response3 } from "../fixtures/product-responses";


export const ProductSchema = z.strictObject({
  id: 
    z.int()
      .positive(),
  name: 
    z.string()
      .trim()
      .min(1),
  price: 
    z.number()
      .positive(),
  currency: 
    z.enum(["EUR", "USD", "SEK"]),
  isAvailable: 
    z.boolean(),
  description: 
    z.string()
      .nullable(),
  discount: 
    z.number()
      .min(0)
      .max(100)
      .optional(),
  tags: 
    z.array(
      z.string()
    ),
  rating: 
    z.number()
      .min(0)
      .max(5)
})

export type Product = z.infer<typeof ProductSchema>;


function validateProduct(
  data: unknown,
  testName: string
) {
  const result = ProductSchema.safeParse(data);

  if (result.success) {
    console.log(`${testName}: PASSED`);
    return;
  }

  console.error(`${testName}: FAILED`);

  console.error(
    result.error.issues.map(issue => ({
      path: issue.path.join('.'),
      message: issue.message
    }))
  );
}

validateProduct(response1, 'Valid product');
validateProduct(response2, 'Invalid price');
validateProduct(response3, 'Invalid types');