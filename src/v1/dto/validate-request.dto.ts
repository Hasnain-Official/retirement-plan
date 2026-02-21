import { IsNumber, Min, ValidateNested, ArrayNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';
import { TransactionDto } from './transaction.dto';

export class ValidateTransactionsRequestDto {

  @IsNumber()
  @Min(0)
  wage: number;

  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => TransactionDto)
  transactions: TransactionDto[];
}