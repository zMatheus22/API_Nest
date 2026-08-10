import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class CriaUsuarioDTO {
  @IsNotEmpty({
    message: 'O nome é obrigatório',
  })
  nome!: string;

  @IsEmail(undefined, {
    message: 'O email é inválido',
  })
  email!: string;

  @MinLength(6, {
    message: 'A senha deve ter pelo menos 6 caracteres',
  })
  senha!: string;
}
