import { TransactionDto } from '../dto/transaction.dto';

export interface InvalidTransaction extends TransactionDto {
  message: string;
}