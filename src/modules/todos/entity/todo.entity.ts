import {
  Entity,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from 'typeorm';

import { User } from '../../auth/entities/user.entity.js';

@Entity('todos')
export class Todo {
  @Column({ primary: true, generated: 'uuid' })
  Id: string;

  @ManyToOne(() => User, (user) => user.Id)
  User: User;

  @Column()
  Title: string;

  @Column({ nullable: true })
  Description: string;

  @CreateDateColumn()
  CreatedAt: Date;

  @UpdateDateColumn()
  UpdatedAt: Date;
}
