import { Injectable } from '@nestjs/common';

@Injectable()
export class UsuarioRepository {
  private usuarios: any[] = [];

  async salvar(usuario: any): Promise<void> {
    this.usuarios.push(usuario);
  }

  async listar(): Promise<any[]> {
    return this.usuarios;
  }
}
