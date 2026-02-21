import { SavingsByDateDto } from './savings-by-date.dto';

export class ReturnsResponseDto {
  transactionsTotalAmount: number;
  transactionsTotalCeiling: number;
  savingsByDates: SavingsByDateDto[];
}