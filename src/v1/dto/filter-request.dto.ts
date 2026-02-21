import { ValidateNested, IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { TransactionDto } from './transaction.dto';
import { QPeriodDto } from './period-q.dto';
import { PPeriodDto } from './period-p.dto';
import { KPeriodDto } from './period-k.dto';

export class FilterRequestDto {

  @ValidateNested({ each: true })
  @Type(() => QPeriodDto)
  q: QPeriodDto[];

  @ValidateNested({ each: true })
  @Type(() => PPeriodDto)
  p: PPeriodDto[];

  @ValidateNested({ each: true })
  @Type(() => KPeriodDto)
  k: KPeriodDto[];

  @IsNumber()
  @Min(0)
  wage: number;

  @ValidateNested({ each: true })
  @Type(() => TransactionDto)
  transactions: TransactionDto[];
}