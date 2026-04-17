import { IsNotEmpty } from "class-validator"
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({name: "tb_produtos"})
export class Produto {

  @PrimaryGeneratedColumn()
  id!: number;

  @IsNotEmpty()
  @Column({ length: 100, nullable:false })
  nome!: string;

  @IsNotEmpty()
  @Column({ length: 255 })
  descricao!: string;

  @IsNotEmpty()
  @Column("decimal", { precision: 10, scale: 2 })
  preco!: number;

  @Column({ default: true })
  ativo!: boolean;

}


