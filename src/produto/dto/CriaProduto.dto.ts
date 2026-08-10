import { IsDateString, IsNotEmpty } from 'class-validator';

export class CriaProdutoDTO {
  @IsNotEmpty({
    message: 'O nome é obrigatório',
  })
  nome!: string;

  @IsNotEmpty({
    message: 'O valor é obrigatório',
  })
  valor!: number;

  @IsNotEmpty({
    message: 'A quantidade disponível é obrigatória',
  })
  quantidadeDisponivel!: number;

  @IsNotEmpty({
    message: 'A descrição é obrigatória',
  })
  descricao!: string;

  @IsNotEmpty({
    message: 'As características são obrigatórias',
  })
  caracteristicas!: Array<{
    nome: string;
    descricao: string;
  }>;

  @IsNotEmpty({
    message: 'As imagens são obrigatórias',
  })
  imagens!: Array<{
    url: string;
    descricao: string;
  }>;

  @IsNotEmpty({
    message: 'A categoria é obrigatória',
  })
  categoria!: string;

  @IsDateString(undefined, {
    message: 'A data de atualização é obrigatória',
  })
  dataCriacao!: string;

  @IsDateString(undefined, {
    message: 'A data de atualização é obrigatória',
  })
  dataAtualizacao!: string;
}
