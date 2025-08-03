import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('event_stats')
export class EventStat {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  eventType: string; // Тип події (напр. 'event.created')

  @Column({ type: 'jsonb' })
  payload: object; // Повні дані повідомлення

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}
