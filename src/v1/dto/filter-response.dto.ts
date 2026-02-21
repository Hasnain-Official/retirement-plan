import { ValidTransactionDto } from './valid-transaction.dto';
import { InvalidTransactionDto } from './invalid-transaction.dto';

export class FilterResponseDto {
  valid: ValidTransactionDto[];
  invalid: InvalidTransactionDto[];
}