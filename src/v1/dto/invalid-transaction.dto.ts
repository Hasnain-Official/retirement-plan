import { TransactionDto } from './transaction.dto';

export class InvalidTransactionDto extends TransactionDto {
  message: string;
}