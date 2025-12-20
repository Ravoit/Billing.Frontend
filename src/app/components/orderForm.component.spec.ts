import {ComponentFixture, TestBed} from '@angular/core/testing';

import {OrderForm} from './orderForm.component';

describe('OrderForm', () => {
  let fixture: ComponentFixture<OrderForm>;
  let component: OrderForm;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderForm]
    })
      .compileComponents();

    fixture = TestBed.createComponent(OrderForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should contain FormGroup', () => {
    let formGroup = component.orderForm;
    expect(formGroup).toBeTruthy();
  });

  it('FormGroup should be invalid when empty', () => {
    let formGroup = component.orderForm;
    formGroup.reset();
    expect(formGroup.invalid).toBeTruthy();
  });

  it('FormGroup should be valid when filled', () => {
    let formGroup = component.orderForm;
    formGroup.setValue({
      orderNumber: '123456',
      userId: '123456',
      amount: 1,
      paymentGatewayId: 'Bank',
      description: 'Test order'
    });
    expect(formGroup.valid).toBeTruthy();
  });
});
