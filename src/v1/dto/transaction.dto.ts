import { IsString, IsNumber, Min, Matches } from 'class-validator';

export class TransactionDto {

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
  date: string;

  @IsNumber()
  amount: number;

  @IsNumber()
  ceiling: number;

  @IsNumber()
  remanent: number;
}