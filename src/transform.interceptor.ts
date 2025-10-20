import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  BadGatewayException,
} from '@nestjs/common';
import { Observable, throwError, of, TimeoutError } from 'rxjs';
import { catchError, map, timeout } from 'rxjs/operators';

export interface Response<T> {
  data: T;
}
@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, Response<T>>
{
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    // const isCached = true;
    // if (isCached) {
    //   return of(['hello']);
    // }
    // console.log(data);
    return next.handle().pipe(
      timeout(5000),
      //   map((data) => ({ data })),
      catchError((err) => {
        if (err instanceof TimeoutError) {
          return throwError(() => new BadGatewayException('Request timeout'));
        }
        return throwError(() => err);
      }),
    );
  }
}
