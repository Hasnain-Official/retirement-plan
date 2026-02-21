import { IsNumber, IsString, Matches, Min } from 'class-validator';

export class QPeriodDto {
  @IsNumber()
  @Min(0)
  fixed: number;

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
  start: string;

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
  end: string;
}