import { Transform, TransformFnParams } from 'class-transformer';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  Length,
} from 'class-validator';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { NumericTransformer } from '../../util/numerictransformer';
import { Categoria } from '../../categoria/entities/categoria.entity';

@Entity({ name: 'tb_produtos' })
export class Produto {
  @PrimaryGeneratedColumn()
  id!: number;

  @Transform(({ value }: TransformFnParams) => (value as string)?.trim())
  @IsNotEmpty({ message: 'O Nome é Obrigatório' })
  @Length(3, 255, { message: 'O Nome deve ter entre 3 e 255 caracteres' })
  @Column({ length: 255, nullable: false })
  nome!: string;

  @Transform(({ value }: TransformFnParams) => (value as string)?.trim())
  @IsNotEmpty({ message: 'A Plataforma é Obrigatória' })
  @Length(2, 100, {
    message: 'O Nome da plataforma precisa ter entre 2 e 100 caracteres',
  })
  @Column({ length: 100, nullable: false })
  plataforma!: string;

  @Transform(({ value }: TransformFnParams) => (value as string)?.trim())
  @IsNotEmpty({ message: 'O Tipo é Obrigatório' })
  @Length(3, 100, { message: 'O Tipo deve ter entre 3 e 100 caracteres' })
  @Column({ length: 100, nullable: false })
  tipo!: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsNotEmpty({ message: 'O Preço é Obrigatório' })
  @IsPositive()
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    transformer: new NumericTransformer(),
  })
  preco!: number;

  @IsOptional()
  @Transform(({ value }: TransformFnParams) => (value as string)?.trim())
  @Length(3, 1000, {
    message: 'O Link da Foto deve ter entre 3 a 1000 caracteres',
  })
  @Column({ length: 1000, nullable: true })
  foto?: string;

  @ManyToOne(() => Categoria, (categoria: Categoria) => categoria.produto)
  categoria: Categoria;
}
