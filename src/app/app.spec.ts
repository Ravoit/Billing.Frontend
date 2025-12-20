import {ComponentFixture, TestBed} from '@angular/core/testing';
import {App} from './app';
import {By} from '@angular/platform-browser';
import {OrderForm} from './components/orderForm.component';
import {provideRouter, Router} from '@angular/router';
import {routes} from './app.routes'; // Import your routes

describe('App', () => {
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes) // Provide routes to the testing module
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(App);
  });

  it('should create the app', () => {
    let component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should contain order form', async () => {
    const router = TestBed.inject(Router);
    router.initialNavigation();
    await fixture.whenStable();
    let orderForm = fixture.debugElement.query(By.directive(OrderForm));
    expect(orderForm).toBeTruthy();
  });
});
