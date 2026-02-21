import { BadRequestException, HttpStatus, Injectable } from '@nestjs/common';
import { ParseTransactionsResponseDto } from './dto/parse-response.dto';
import { parseTransactionsRequestDto } from './dto/parse-request.dto';
import { Transaction } from './interface/transaction.interface';
import { ValidateTransactionsRequestDto } from './dto/validate-request.dto';
import { ValidateTransactionsResponseDto } from './dto/validate-response.dto';
import { TransactionDto } from './dto/transaction.dto';
import { FilterRequestDto } from './dto/filter-request.dto';
import { FilterResponseDto } from './dto/filter-response.dto';
import { ValidTransactionDto } from './dto/valid-transaction.dto';
import { InvalidTransactionDto } from './dto/invalid-transaction.dto';
import { ReturnsRequestDto } from './dto/return-request.dto';
import { ReturnsResponseDto } from './dto/returns-response.dto';
import { SavingsByDateDto } from './dto/savings-by-date.dto';
import { PerformanceResponseDto } from './dto/performance-response.dto';
import * as os from 'os';

@Injectable()
export class V1Service {
    constructor() {}

    parseTransactions(expenses: parseTransactionsRequestDto[]): ParseTransactionsResponseDto {

        if (!Array.isArray(expenses)) {
            throw new BadRequestException('Input must be an array');
        }

        // Assuming the maximum allowed transactions parsing is 10^6 as per the problem statement
        if (expenses.length >= 1_000_000) {
        throw new BadRequestException('Maximum 10^6 transactions allowed');
        }

        let totalExpense = 0;
        let totalRemanent = 0;

        const transactions: Transaction[] = expenses.map((expense) => {
            const integerAmount = Math.floor(expense.amount);

            const ceiling =
                Math.floor((integerAmount + 99) / 100) * 100;

            const remanent = ceiling - integerAmount;

            totalExpense += integerAmount;
            totalRemanent += remanent;

            return {
                date: expense.date,
                amount: integerAmount,
                ceiling,
                remanent,
            };
        });

    return { 
        status: 'success', 
        statusCode: HttpStatus.OK, 
        message: `Successfully parsed ${transactions.length} transactions`, 
        transactions 
    };
  }

    validateTransactions(
        data: ValidateTransactionsRequestDto,
    ): ValidateTransactionsResponseDto {

        const valid: TransactionDto[] = [];
        const invalid: any[] = [];

        // const seen = new Set<string>();

        for (const tx of data.transactions) {

            const key = `${tx.date}-${tx.amount}`;

            // if (seen.has(key)) {
            // duplicate.push(tx);
            // continue;
            // }

            // seen.add(key);

            // Rule 1: Negative amount
            if (tx.amount < 0) {
            invalid.push({
                ...tx,
                message: 'Negative amounts are not allowed',
            });
            continue;
            }

            // Rule 2: Ceiling validation
            if (tx.ceiling < tx.amount) {
            invalid.push({
                ...tx,
                message: 'Ceiling must be >= amount',
            });
            continue;
            }

            // Rule 3: Remanent validation
            if (tx.remanent !== tx.ceiling - tx.amount) {
            invalid.push({
                ...tx,
                message: 'Remanent calculation is incorrect',
            });
            continue;
            }

            valid.push(tx);
        }

        return {
            valid,
            invalid
        };
    }

    filterTransactions( data: FilterRequestDto ): FilterResponseDto {

        const valid: ValidTransactionDto[] = [];
        const invalid: InvalidTransactionDto[] = [];
        const seen = new Set<string>();

        for (const tx of data.transactions) {

            const key = `${tx.date}-${tx.amount}`;

            if (seen.has(key)) {
            invalid.push({
                ...tx,
                message: 'Duplicate transaction',
            });
            continue;
            }

            seen.add(key);

            if (tx.amount < 0) {
            invalid.push({
                ...tx,
                message: 'Negative amounts are not allowed',
            });
            continue;
            }

            let remanent = tx.remanent;
            const txTime = new Date(tx.date).getTime();

            // q
            for (const q of data.q || []) {
            const start = new Date(q.start).getTime();
            const end = new Date(q.end).getTime();
            if (txTime >= start && txTime <= end) {
                remanent = q.fixed;
            }
            }

            // p
            for (const p of data.p || []) {
            const start = new Date(p.start).getTime();
            const end = new Date(p.end).getTime();
            if (txTime >= start && txTime <= end) {
                remanent += p.extra;
            }
            }

            // k
            let inKPeriod = false;
            for (const k of data.k || []) {
            const start = new Date(k.start).getTime();
            const end = new Date(k.end).getTime();
            if (txTime >= start && txTime <= end) {
                inKPeriod = true;
                break;
            }
            }

            if (!inKPeriod) {
            invalid.push({
                ...tx,
                message: 'Transaction not in evaluation period',
            });
            continue;
            }

            valid.push({
            ...tx,
            remanent,
            inkPeriod: true,
            });
        }

        return {
            valid,
            invalid,
        };
    }

     private calculateCeiling(amount: number): number {
    return Math.floor((amount + 99) / 100) * 100;
  }

    private applyPeriods(date: string, baseRemanent: number, data: ReturnsRequestDto): number {
        const txTime = new Date(date).getTime();
        let remanent = baseRemanent;

        // q override
        for (const q of data.q || []) {
        const start = new Date(q.start).getTime();
        const end = new Date(q.end).getTime();
        if (txTime >= start && txTime <= end) {
            remanent = q.fixed;
        }
        }

        // p addition
        for (const p of data.p || []) {
        const start = new Date(p.start).getTime();
        const end = new Date(p.end).getTime();
        if (txTime >= start && txTime <= end) {
            remanent += p.extra;
        }
        }

        return remanent;
    }

    calculateReturns(
        data: ReturnsRequestDto,
        annualRate: number,
        isNps: boolean,
    ): ReturnsResponseDto {

        const years = data.age < 60 ? 60 - data.age : 5;
        const inflationRate = data.inflation / 100;

        let totalAmount = 0;
        let totalCeiling = 0;

        const processedTransactions = data.transactions
        .filter(tx => tx.amount >= 0);

        const enriched = processedTransactions.map(tx => {
        const ceiling = this.calculateCeiling(tx.amount);
        const remanent = ceiling - tx.amount;
        const finalRemanent = this.applyPeriods(tx.date, remanent, data);

        totalAmount += tx.amount;
        totalCeiling += ceiling;

        return {
            date: tx.date,
            remanent: finalRemanent,
        };
        });

        const savingsByDates: SavingsByDateDto[] = [];

        for (const k of data.k || []) {

        const start = new Date(k.start).getTime();
        const end = new Date(k.end).getTime();

        let amount = 0;

        for (const tx of enriched) {
            const txTime = new Date(tx.date).getTime();
            if (txTime >= start && txTime <= end) {
            amount += tx.remanent;
            }
        }

        const finalValue =
            amount * Math.pow(1 + annualRate, years);

        const realValue =
            finalValue / Math.pow(1 + inflationRate, years);

        const profit = realValue - amount;

        let taxBenefit = 0;

        if (isNps) {
            const annualIncome = data.wage * 12;
            const deduction = Math.min(
            amount,
            annualIncome * 0.1,
            200000,
            );

            taxBenefit = 0; 
        }

        savingsByDates.push({
            start: k.start,
            end: k.end,
            amount,
            profit: Number(profit.toFixed(2)),
            taxBenefit,
        });
        }

        return {
        transactionsTotalAmount: totalAmount,
        transactionsTotalCeiling: totalCeiling,
        savingsByDates,
        };
    }

    getPerformance(): PerformanceResponseDto {

        const start = process.hrtime();

        // Memory usage
        const memoryUsage = process.memoryUsage().heapUsed / 1024 / 1024;
        const memory = `${memoryUsage.toFixed(2)} MB`;

        // Thread count
        const threads = os.cpus().length;

        const diff = process.hrtime(start);
        const milliseconds = diff[0] * 1000 + diff[1] / 1e6;

        const formattedTime = this.formatDuration(milliseconds);

        return {
        time: formattedTime,
        memory,
        threads,
        };
    }

    private formatDuration(ms: number): string {
        const hours = Math.floor(ms / 3600000);
        ms %= 3600000;
        const minutes = Math.floor(ms / 60000);
        ms %= 60000;
        const seconds = Math.floor(ms / 1000);
        const milliseconds = Math.floor(ms % 1000);

        return `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(seconds)}.${milliseconds
        .toString()
        .padStart(3, '0')}`;
    }

    private pad(num: number): string {
        return num.toString().padStart(2, '0');
    }
}
