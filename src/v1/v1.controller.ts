import { Body, Controller, Get, Post } from '@nestjs/common';
import { V1Service } from './v1.service';
import { ParseTransactionsResponseDto } from './dto/parse-response.dto';
import { parseTransactionsRequestDto } from './dto/parse-request.dto';
import { ValidateTransactionsRequestDto } from './dto/validate-request.dto';
import { ValidateTransactionsResponseDto } from './dto/validate-response.dto';
import { FilterRequestDto } from './dto/filter-request.dto';
import { FilterResponseDto } from './dto/filter-response.dto';
import { ReturnsRequestDto } from './dto/return-request.dto';
import { ReturnsResponseDto } from './dto/returns-response.dto';
import { PerformanceResponseDto } from './dto/performance-response.dto';

@Controller('v1')
export class V1Controller {
    constructor(private readonly v1Service: V1Service) {}

    /**
     * @function parseTransactions
     * @description "To parse the transactions and return the total expense, remanent and invested amount"
     * @param {bodyData: expenseDto[]}
     * @returns {ParseTransactionsResponseDto}
     */
    @Post('transactions\\:parse')
    parseTransactions(@Body() bodyData: parseTransactionsRequestDto[]): ParseTransactionsResponseDto {
        return this.v1Service.parseTransactions(bodyData);
    }

    @Post('transactions\\:validator')
    validateTransactions(@Body() bodyData: ValidateTransactionsRequestDto): ValidateTransactionsResponseDto {
        return this.v1Service.validateTransactions(bodyData);
    }
    
    @Post('transactions\\:filter')
    filterTransactions( @Body() body: FilterRequestDto ): FilterResponseDto {
        return this.v1Service.filterTransactions(body);
    }

    @Post('returns\\:nps')
    calculateNps(
        @Body() body: ReturnsRequestDto,
    ): ReturnsResponseDto {
        return this.v1Service.calculateReturns(
            body,
            0.0711,
            true,
        );
    }

    @Post('returns\\:index')
    calculateIndex(
        @Body() body: ReturnsRequestDto,
    ): ReturnsResponseDto {
        return this.v1Service.calculateReturns(
            body,
            0.1449,
            false,
        );
    }

    @Get('performance')
    getPerformance(): PerformanceResponseDto {
        return this.v1Service.getPerformance();
    }
}
