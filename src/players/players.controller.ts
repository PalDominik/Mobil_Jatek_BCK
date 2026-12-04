import { Body, Controller, Param, ParseIntPipe, Post } from '@nestjs/common';
import { PlayersService } from './players.service.js';
import { PresentDto } from './dto/present.dto.js';

@Controller('players')
export class PlayersController {
  constructor(private readonly playersService: PlayersService) {}

  @Post(':id/roll')
  roll(@Param('id', ParseIntPipe) id: number) {
    return this.playersService.roll(id);
  }

  @Post(':id/transfer')
  transfer(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: PresentDto,
  ) {
    return this.playersService.transfer(id, dto);
  }
}
