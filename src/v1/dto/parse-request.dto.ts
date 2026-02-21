import { IsNumber, IsString, Matches, Max, Min } from "class-validator";

export class parseTransactionsRequestDto {
    @IsString()
    @Matches(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/, {
        message: 'Date must be in format YYYY-MM-DD HH:mm:ss',
    })
    date: string;

    @IsNumber()
    @Min(0)
    @Max(1000000)
    amount: number;
}