import { Test, TestingModule } from '@nestjs/testing';
import { ProdutoController } from './produto.controller';
import { ProdutoRepository } from './produto.repository';
import { describe, beforeEach, test, expect, jest } from '@jest/globals';

// jest.Mocked<T> converte automaticamente todos os métodos de T em mocks tipados
type MockProdutoRepository = jest.Mocked<ProdutoRepository>;

const criarMockProdutoRepository = (): MockProdutoRepository =>
  ({
    salvar: jest.fn(),
    listar: jest.fn(),
  }) as unknown as MockProdutoRepository;

describe('ProdutoController', () => {
  let controller: ProdutoController;
  let repository: MockProdutoRepository;

  beforeEach(async () => {
    // Cria um mock novo a cada teste para garantir isolamento
    const mockRepository = criarMockProdutoRepository();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProdutoController],
      providers: [
        {
          provide: ProdutoRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    controller = module.get<ProdutoController>(ProdutoController);
    repository = mockRepository;
  });

  // ─────────────────────────────────────────────
  // GET /produtos
  // ─────────────────────────────────────────────
  describe('listarProdutos (GET /produtos)', () => {
    test('deve retornar uma lista vazia quando não há produtos cadastrados', async () => {
      repository.listar.mockResolvedValue([] as any);

      const resultado = await controller.listarProdutos();

      expect(resultado).toEqual([]);
      expect(repository.listar).toHaveBeenCalledTimes(1);
    });

    test('deve retornar a lista de produtos cadastrados', async () => {
      const produtosMock = [
        {
          nome: 'Figura de ação Marvel Homem Aranha Olympus Homem Aranha E6358 de Hasbro Classic',
          valor: 70.0,
          quantidadeDisponivel: 10,
          descricao: 'Produto novo, bem acabado, alegria para colecionadores',
          caracteristicas: [
            {
              nome: 'Fabricante',
              descricao: 'Iron Studios',
            },
            {
              nome: 'material',
              descricao: 'Plástico',
            },
          ],
          imagens: [
            {
              url: 'https://i.imgur.com/dwDZICq.jpg',
              descricao: 'Imagem do Homem Aranha',
            },
          ],
          categoria: 'Colecionáveis',
          dataCriacao: '2022-10-12T14:22:53.496Z',
          dataAtualizacao: '2022-10-12T14:22:53.496Z',
        },
      ];

      repository.listar.mockResolvedValue(produtosMock);

      const resultado = await controller.listarProdutos();

      expect(resultado).toEqual(produtosMock);
      expect(resultado).toHaveLength(1);
      expect(repository.listar).toHaveBeenCalledTimes(1);
    });
  });

  // ─────────────────────────────────────────────
  // POST /produtos
  // ─────────────────────────────────────────────
  describe('criarProduto (POST /produtos)', () => {
    test('deve salvar um novo produto e retornar sucesso', async () => {
      const novoProduto = { nome: 'Produto D', preco: 40.0 };

      repository.salvar.mockResolvedValue(undefined);

      const resultado = await controller.criarProduto(novoProduto);

      expect(repository.salvar).toHaveBeenCalledTimes(1);
      expect(repository.salvar).toHaveBeenCalledWith(novoProduto);

      expect(resultado).toEqual({ message: 'Produto criado com sucesso' });
    });
  });

  // ─────────────────────────────────────────────
  // Testes de instanciação
  // ─────────────────────────────────────────────
  describe('instanciação', () => {
    test('o controller deve estar definido', () => {
      expect(controller).toBeDefined();
    });
  });
});
