import { nanoid } from "nanoid";

export class Transaction {
    readonly id = nanoid(); //gera id unico
    readonly date = new Date();

    constructor(
        public readonly type: TypeTransaction,
        public readonly value: number
    ) {}
}

export enum TypeTransaction{
    DEPOSIT = "Depósito",
    BALANCE = "Saque"
}
