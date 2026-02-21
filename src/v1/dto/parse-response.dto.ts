import { Transaction } from "../interface/transaction.interface";

export class ParseTransactionsResponseDto {
  status: string;
  statusCode: number;
  message: string;
  transactions: Transaction[];
}