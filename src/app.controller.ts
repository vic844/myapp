import {
  Controller,
  ForbiddenException,
  Get,
  HttpCode,
  Post,
  UseFilters,
  Param,
  ParseIntPipe,
  UsePipes,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AppService } from './app.service';
import { Req, Request } from '@nestjs/common';
import { HttpExceptionFilter } from './exception/filter';
import { ZodValidationPipe } from './validation/pipe';
import { createCatSchema, CreateCatDto } from './dto/cat';
import { Body } from '@nestjs/common';
import { AuthGuard, RolesGuard } from './guard/guard';
import { Roles, User } from './guard/decorator';
import { LoggingInterceptor } from './interceptor/interceptor';
import { TransformInterceptor } from './transform.interceptor';

// @UseGuards(RolesGuard)
@UseInterceptors(TransformInterceptor)
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('')
  // @Redirect('https://nestjs.com', 301)
  async getHello() {
    return this.appService.getHello();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return id + 1;
  }

  @Post('getUser')
  @UseFilters(HttpExceptionFilter)
  // @UsePipes(new ZodValidationPipe(createCatSchema))
  // @Roles(['admin'])
  // @UseGuards(RolesGuard)
  @HttpCode(206)
  async postHello(@Body() body: CreateCatDto, @User() user: any) {
    console.log(user);
    // throw new ForbiddenException();
    console.log(body);
    return 'zhangsan';
  }
}
