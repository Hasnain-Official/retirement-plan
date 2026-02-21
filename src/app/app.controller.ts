import { Controller, Get, HttpStatus, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { HealthResponseDTO } from './dto/health-response.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  /**
   * @function getHello
   * @description "Hello World!"
   * @returns {string}
   */
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  /**
   * @function checkHealth
   * @description "To Check server health"
   * @returns HealthResponseDTO
   */
  @Get('/health')
  checkHealth(): HealthResponseDTO {
    return { status: HttpStatus.OK, message: 'Server is Healthy!', timestamp: new Date().toISOString() };
  } 
}
