
import * as z from 'zod';

// Card payment
export const CardPaymentSchema = z.strictObject({
  paymentMethod: 
    z.literal('card'),
  transactionId: 
    z.string()
      .min(1),
  last4: 
    z.string()
      .regex(/^\d{4}$/),
});

// PayPal payment
export const PayPalPaymentSchema = z.strictObject({
  paymentMethod: 
    z.literal('paypal'),
  transactionId: 
    z.string()
      .min(1),
  payerEmail: 
    z.email(),
});

// Bank transfer
export const BankTransferSchema = z.strictObject({
  paymentMethod: 
    z.literal('bank'),
  transactionId: 
    z.string()
      .min(1),
  iban: 
    z.string()
      .regex(
    /^[A-Z]{2}\d{2}[A-Z0-9]{1,30}$/
  ),
});

// Discriminated union
export const PaymentSchema = z.discriminatedUnion(
  'paymentMethod',
  [
    CardPaymentSchema,
    PayPalPaymentSchema,
    BankTransferSchema,
  ]
);

// Type inference
export type CardPayment = z.infer<typeof CardPaymentSchema>;
export type PayPalPayment = z.infer<typeof PayPalPaymentSchema>;
export type BankTransfer = z.infer<typeof BankTransferSchema>;
export type Payment = z.infer<typeof PaymentSchema>;
