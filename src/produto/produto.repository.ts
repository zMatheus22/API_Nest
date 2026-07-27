import { Injectable } from '@nestjs/common';

@Injectable()
export class ProdutoRepository {
  private produtos: any[] = [];

  async salvar(produto: any): Promise<void> {
    this.produtos.push(produto);
  }

  async listar(): Promise<any[]> {
    return this.produtos;
  }
}
