import { TransactionDto } from './transaction.dto';
import { InvalidTransaction } from '../interface/invalid-transaction.interface';

export class ValidateTransactionsResponseDto {
  valid: TransactionDto[];
  invalid: InvalidTransaction[];
//   duplicate: TransactionDto[];
}