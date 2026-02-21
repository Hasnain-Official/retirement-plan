import { IsNumber, IsString } from 'class-validator';

export class HealthResponseDTO {
    @IsNumber()
    status!: number;

    @IsString()
    message!: string;

    // Optional: Add a timestamp for better debugging
    @IsString()
    timestamp: string = new Date().toISOString();
}