import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsuarioRepository } from './usuario.repository';
import { CriaUsuarioDTO } from './dto/CriaUsuario.dto';

@Controller('/usuarios')
export class UsuarioController {
  constructor(private usuarioRepository: UsuarioRepository) {}

  @Post()
  async criarUsuario(@Body() dadosUsuario: CriaUsuarioDTO): Promise<any> {
    this.usuarioRepository.salvar(dadosUsuario);
    return { dadosUsuario };
  }

  @Get()
  async listarUsuarios(): Promise<any[]> {
    return this.usuarioRepository.listar();
  }
}
