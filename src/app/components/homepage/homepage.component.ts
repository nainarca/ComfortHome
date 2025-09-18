import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PaymentService } from '../../services/payment.service';

@Component({
  selector: 'app-homepage',
  templateUrl: './homepage.component.html',
  styleUrls: ['./homepage.component.css']
})
export class HomepageComponent {
  constructor(
    private paymentService: PaymentService,
    private router: Router
  ) { }

  openPayment(serviceId: string) {
    this.paymentService.openPaymentPopup(serviceId);
  }

  viewDetails(serviceId: string) {
    this.router.navigate(['/room-details', serviceId]);
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }
}
