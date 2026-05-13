/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { SetMetadata } from '@nestjs/common';
import { UserRole } from 'src/modules/user/schemas/user.schema';

export const ROLES_KEY = 'roles';
export const Roles = (...args: UserRole[]) => SetMetadata(ROLES_KEY, args);
