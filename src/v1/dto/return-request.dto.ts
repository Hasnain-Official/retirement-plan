import {
  IsNumber,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { QPeriodDto } from './period-q.dto';
import { PPeriodDto } from './period-p.dto';
import { KPeriodDto } from './period-k.dto';
import { parseTransactionsRequestDto } from './parse-request.dto';

export class ReturnsRequestDto {

  @IsNumber()
  @Min(0)
  age: number;

  @IsNumber()
  @Min(0)
  wage: number;

  @IsNumber()
  @Min(0)
  inflation: number;

  @ValidateNested({ each: true })
  @Type(() => QPeriodDto)
  q: QPeriodDto[];

  @ValidateNested({ each: true })
  @Type(() => PPeriodDto)
  p: PPeriodDto[];

  @ValidateNested({ each: true })
  @Type(() => KPeriodDto)
  k: KPeriodDto[];

  @ValidateNested({ each: true })
  @Type(() => parseTransactionsRequestDto)
  transactions: parseTransactionsRequestDto[];
}