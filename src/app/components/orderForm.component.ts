import {Component, signal} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ReactiveFormsModule, FormBuilder, FormGroup, Validators} from '@angular/forms';
import {OrderService} from '../services/order.service';
import {PaymentReceiptModel} from '../models/paymentReceipt.model';
import {OrderRequestModel} from '../models/orderRequest.model';

@Component({
  selector: 'order-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './orderForm.component.html',
  styleUrl: './orderForm.component.css'
})

export class OrderForm {
  orderForm: FormGroup;
  receipt = signal<PaymentReceiptModel | null>(null);
  error = signal<string | null>(null);

  gateways = [
    {id: 'Bank', name: 'Bank Transfer'},
    {id: 'PayPal', name: 'PayPal'},
    {id: 'Broken', name: 'Broken gateway'}
  ];

  constructor(private fb: FormBuilder, private orderService: OrderService) {
    this.orderForm = this.fb.group({
      orderNumber: ['', Validators.required],
      userId: ['', Validators.required],
      amount: [1, [Validators.required, /*Validators.min(0.01)*/]],
      paymentGatewayId: ['', Validators.required],
      description: ['']
    });
  }

  onSubmit() {
    if (this.orderForm.invalid) {
      return;
    }

    this.receipt.set(null);
    this.error.set(null);

    const order: OrderRequestModel = this.orderForm.value;

    this.orderService.processOrder(order).subscribe({
      next: (res) => {
        this.receipt.set(res);
      },
      error: (err) => {
        this.error.set(err.error?.error || 'Unknown error');
      },
      complete: () => {
        this.orderForm.reset();
      }
    });
  }
}
