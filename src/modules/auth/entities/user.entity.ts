import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Todo } from '../../todos/entity/todo.entity.js';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  Id: string;

  @Column()
  FirstName: string;

  @Column()
  LastName: string;

  @Column({ unique: true })
  Email: string;

  @Column()
  Password: string;

  @OneToMany(() => Todo, (todo) => todo.User)
  Todos: Todo[];

  @CreateDateColumn()
  CreatedAt: Date;

  @UpdateDateColumn()
  UpdatedAt: Date;
}
