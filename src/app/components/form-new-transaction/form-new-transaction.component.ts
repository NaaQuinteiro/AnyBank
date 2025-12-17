import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Transaction, TypeTransaction } from '../../models/transaction';
import { KeyValuePipe } from '@angular/common';

@Component({
  selector: 'app-form-new-transaction',
  imports: [FormsModule, KeyValuePipe],
  templateUrl: './form-new-transaction.component.html',
  styleUrl: './form-new-transaction.component.scss'
})

export class FormNewTransactionComponent {
  transactionType = ""
  transactioValue = "";

  transactioTypeEnum = TypeTransaction;

  createdTransaction = output<Transaction>(); //signal do tipo Transaction

  submited() {
    const transaction = new Transaction(
      this.transactionType as TypeTransaction,
      Number(this.transactioValue)
    );

    this.createdTransaction.emit(transaction); 

    this.transactionType = "";
    this.transactioValue = "";
  }
}
