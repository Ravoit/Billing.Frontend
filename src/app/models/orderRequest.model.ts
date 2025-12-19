export interface OrderRequestModel {
  orderNumber: string;
  userId: string;
  amount: number;
  paymentGatewayId: string;
  description?: string;
}
