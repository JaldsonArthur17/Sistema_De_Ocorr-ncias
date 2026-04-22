import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Aluno } from 'src/aluno/aluno.entity';

@Entity('professores')
export class Professor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @ManyToMany(() => Aluno)
  @JoinTable({
    name: 'professor_aluno',
    joinColumn: { name: 'professorId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'alunoId', referencedColumnName: 'id' },
  })
  alunos: Aluno[];
}
