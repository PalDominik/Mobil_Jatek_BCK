import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { PresentDto } from './dto/present.dto.js';

const WEAPON_PRICE = 3000;
const TRANSFER_FEE = 500;
const WEAPON_TYPES = ['sword', 'bow', 'gun'];
const MIN_ATK = 10;
const MAX_ATK = 100;

@Injectable()
export class PlayersService {
  constructor(private readonly prisma: PrismaService) {}

  roll(id: number) {
    return this.prisma.$transaction(async (tx) => {
      const player = await tx.player.findUnique({ where: { id } });
      if (!player) throw new NotFoundException('Player not found');
      if (player.coins < WEAPON_PRICE) {
        throw new ConflictException('Not enough coins');
      }

      await tx.player.update({
        where: { id },
        data: { coins: { decrement: WEAPON_PRICE } },
      });

      const type = WEAPON_TYPES[Math.floor(Math.random() * WEAPON_TYPES.length)];
      const atk = MIN_ATK + Math.floor(Math.random() * (MAX_ATK - MIN_ATK + 1));

      return tx.weapon.create({ data: { type, atk, playerId: id } });
    });
  }

  transfer(id: number, dto: PresentDto) {
    return this.prisma.$transaction(async (tx) => {
      if (id === dto.targetId) {
        throw new ConflictException('Cannot send coins to yourself');
      }

      const player = await tx.player.findUnique({ where: { id } });
      if (!player) throw new NotFoundException('Player not found');
      if (player.coins < dto.amount + TRANSFER_FEE) {
        throw new ConflictException('Not enough coins');
      }

      const updated = await tx.player.update({
        where: { id },
        data: { coins: { decrement: dto.amount + TRANSFER_FEE } },
      });

      try {
        await tx.player.update({
          where: { id: dto.targetId },
          data: { coins: { increment: dto.amount } },
        });
      } catch {
        throw new ConflictException('Target player does not exist');
      }

      return updated;
    });
  }
}
