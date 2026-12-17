
import * as z from 'zod';

// Customer
export const CustomerSchema = z.strictObject({
  id: 
    z.int()
    .positive(),
  email: 
    z.email(),
});

// Order item
export const OrderItemSchema = z.strictObject({
  productId: 
    z.int()
      .positive(),
  quantity: 
    z.int()
      .positive(),
  price: 
    z.number()
      .positive(),
});

// Order
export const OrderSchema = z.strictObject({
  id: 
    z.int()
    .positive(),

  status: 
    z.enum([
    'pending',
    'paid',
    'cancelled',
  ]),

  customer: 
    CustomerSchema,

  items: 
    z.array(
      OrderItemSchema
    ),

  total: 
    z.number()
      .positive(),
})
  .refine(
  (data) => {
    const calculatedTotal = data.items.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0
    );

    return data.total === calculatedTotal;
  },
  {
    error: 'Order total does not match items total',
    path: ['total'],
  }
);

// Type inference
export type Customer = z.infer<typeof CustomerSchema>;
export type OrderItem = z.infer<typeof OrderItemSchema>;
export type Order = z.infer<typeof OrderSchema>;
