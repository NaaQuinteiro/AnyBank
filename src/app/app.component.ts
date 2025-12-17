import { Component, computed, signal } from '@angular/core';
import { BannerComponent } from "./components/banner/banner.component";
import { FormNewTransactionComponent } from "./components/form-new-transaction/form-new-transaction.component";
import { Transaction, TypeTransaction } from './models/transaction';
import { BankStatementComponent } from "./components/bank-statement/bank-statement.component";

@Component({
  selector: 'app-root',
  imports: [BannerComponent, FormNewTransactionComponent, BankStatementComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  transactions = signal<Transaction[]>([]);

  balance = computed(() => {
    return this.transactions().reduce((acc, currentTransaction) => {
      switch (currentTransaction.type) {
        case TypeTransaction.DEPOSIT:
          return acc + currentTransaction.value;

        case TypeTransaction.BALANCE:
          return acc - currentTransaction.value;

        default:
          throw new Error("Tipo de transação não identificado.")
      }
    }, 0);
  })

  //Função chamada após o output do filho ser emitido
  processTransaction(transaction: Transaction) {
    if (transaction.type === TypeTransaction.BALANCE && transaction.value > this.balance()){
      return alert("Saldo insuficiente!")
    }
    this.transactions.update((currentList) => [transaction, ...currentList]);
  }
}
