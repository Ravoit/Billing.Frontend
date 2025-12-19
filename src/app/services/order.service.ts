import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {PaymentReceiptModel} from '../models/paymentReceipt.model';
import {OrderRequestModel} from '../models/orderRequest.model';
import {environment} from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = environment.apiUrl + '/orders';
  private http = inject(HttpClient);

  processOrder(order: OrderRequestModel): Observable<PaymentReceiptModel> {
    return this.http.post<PaymentReceiptModel>(this.apiUrl, order);
  }
}
