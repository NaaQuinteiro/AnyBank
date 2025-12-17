import { Component, input } from '@angular/core';
import { WelcomeComponent } from "./welcome/welcome.component";
import { BankAccountComponent } from "./bank-account/bank-account.component";

@Component({
  selector: 'app-banner',
  imports: [WelcomeComponent, BankAccountComponent],
  templateUrl: './banner.component.html',
  styleUrl: './banner.component.scss'
})
export class BannerComponent {
  balance = input.required<number>();

}
