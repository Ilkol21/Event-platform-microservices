// src/users/user.entity.ts
import { Entity, PrimaryColumn, Column, BeforeInsert } from 'typeorm'; // Змінено PrimaryGeneratedColumn на PrimaryColumn
import { v4 as uuidv4 } from 'uuid'; // Імпортуємо v4 як uuidv4

@Entity('users') // Назва таблиці в базі даних
export class User {
  @PrimaryColumn({ type: 'uuid' }) // Тепер це PrimaryColumn, а не PrimaryGeneratedColumn
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ default: 'user' })
  role: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;

  @BeforeInsert() // Цей декоратор викликається перед вставкою нового запису
  generateId() {
    // Гарантуємо, що ID генерується тільки якщо він ще не встановлений
    // (наприклад, при створенні сутності в сервісі)
    if (!this.id) {
      this.id = uuidv4(); // Генеруємо UUID за допомогою імпортованої функції
    }
  }
}
