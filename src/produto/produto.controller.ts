import { Body, Controller, Get, Post } from '@nestjs/common';
import { ProdutoRepository } from './produto.repository';

@Controller('/produtos')
export class ProdutoController {
  constructor(private produtoRepository: ProdutoRepository) {}

  @Post()
  async criarProduto(@Body() dadosProduto: any): Promise<any> {
    this.produtoRepository.salvar(dadosProduto);
    return { message: 'Produto criado com sucesso' };
  }

  @Get()
  async listarProdutos(): Promise<any[]> {
    return this.produtoRepository.listar();
  }
}
