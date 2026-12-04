import { IsInt, Min } from 'class-validator';

export class PresentDto {
  @IsInt()
  targetId: number;

  @IsInt()
  @Min(1)
  amount: number;
}
