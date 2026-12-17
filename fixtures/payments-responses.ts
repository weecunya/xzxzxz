export const cardPayment = {
  "paymentMethod": "card",
  "transactionId": "TX-123",
  "last4": "4242"
}
export const bankPayment = {
  "paymentMethod": "bank",
  "transactionId": "TX-789",
  "iban": "DE89370400440532013000"
}
export const paypalPayment = {
  "paymentMethod": "paypal",
  "transactionId": "TX-456",
  "payerEmail": "user@example.com"
}

export const invalidCardPayment = {
  "paymentMethod": "card",
  "transactionId": "TX-123",
  "payerEmail": "user@example.com"
}