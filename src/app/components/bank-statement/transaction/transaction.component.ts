import { CurrencyPipe, DatePipe, TitleCasePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Transaction, TypeTransaction } from '../../../models/transaction';

@Component({
  selector: 'app-transaction',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './transaction.component.html',
  styleUrl: './transaction.component.scss'
})
export class TransactionComponent {
  transaction = input.required<Transaction>();

  value = computed(() => {
    if(this.transaction().type === TypeTransaction.BALANCE){
      return -this.transaction().value;
    }
    return this.transaction().value;
  })
}
