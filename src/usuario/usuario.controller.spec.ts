import { Test, TestingModule } from '@nestjs/testing';
import { describe, beforeEach, test, expect, jest } from '@jest/globals';
import { UsuarioController } from './usuario.controller';
import { UsuarioRepository } from './usuario.repository';

/**
 * Testes unitários para o UsuarioController.
 *
 * Boas práticas aplicadas:
 * 1. Mock do repositório — isolamos o controller da implementação real do repository.
 * 2. Arrange-Act-Assert (AAA) — cada teste segue esse padrão para clareza.
 * 3. Testes independentes — cada teste roda de forma isolada com seu próprio módulo.
 * 4. Nomes descritivos — os nomes dos testes descrevem o comportamento esperado.
 * 5. Async/await — tratamento correto de métodos assíncronos.
 * 6. toEqual vs toBe — usamos toEqual para comparar objetos por valor, não referência.
 */

// Tipo auxiliar para o mock, permitindo espionar os métodos do repository
type MockUsuarioRepository = jest.Mocked<UsuarioRepository>;

/**
 * Factory function que cria um mock do UsuarioRepository.
 * Centralizar a criação de mocks facilita manutenção —
 * se o repository ganhar novos métodos, basta atualizar aqui.
 */
const criarMockUsuarioRepository = (): MockUsuarioRepository =>
  ({
    salvar: jest.fn(),
    listar: jest.fn(),
  }) as unknown as MockUsuarioRepository;

describe('UsuarioController', () => {
  let controller: UsuarioController;
  let repository: MockUsuarioRepository;

  beforeEach(async () => {
    // Cria um mock novo a cada teste para garantir isolamento
    const mockRepository = criarMockUsuarioRepository();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsuarioController],
      providers: [
        {
          // Substitui o UsuarioRepository real pelo mock
          provide: UsuarioRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    controller = module.get<UsuarioController>(UsuarioController);
    repository = mockRepository;
  });

  // ─────────────────────────────────────────────
  // GET /usuarios
  // ─────────────────────────────────────────────
  describe('listarUsuarios (GET /usuarios)', () => {
    test('deve retornar uma lista vazia quando não há usuários cadastrados', async () => {
      // Arrange: configura o mock para retornar lista vazia
      repository.listar.mockResolvedValue([]);

      // Act: chama o método do controller
      const resultado = await controller.listarUsuarios();

      // Assert: verifica o retorno e se o repository foi chamado
      expect(resultado).toEqual([]);
      expect(repository.listar).toHaveBeenCalledTimes(1);
    });

    test('deve retornar a lista de usuários cadastrados', async () => {
      // Arrange: configura o mock com dados simulados
      const usuariosMock = [
        { nome: 'João Silva', email: 'joao@email.com' },
        { nome: 'Maria Santos', email: 'maria@email.com' },
      ];
      repository.listar.mockResolvedValue(usuariosMock);

      // Act
      const resultado = await controller.listarUsuarios();

      // Assert
      expect(resultado).toEqual(usuariosMock);
      expect(resultado).toHaveLength(2);
      expect(repository.listar).toHaveBeenCalledTimes(1);
    });
  });

  // ─────────────────────────────────────────────
  // POST /usuarios
  // ─────────────────────────────────────────────
  describe('criarUsuario (POST /usuarios)', () => {
    test('deve criar um usuário e retornar os dados enviados', async () => {
      // Arrange
      const novoUsuario = {
        nome: 'Carlos Oliveira',
        email: 'carlos@email.com',
        senha: 'senha123',
      };
      repository.salvar.mockResolvedValue(undefined);

      // Act
      const resultado = await controller.criarUsuario(novoUsuario);

      // Assert: verifica que o repository.salvar foi chamado com os dados corretos
      expect(repository.salvar).toHaveBeenCalledTimes(1);
      expect(repository.salvar).toHaveBeenCalledWith(novoUsuario);

      // Assert: verifica o formato de resposta do controller
      expect(resultado).toEqual({ dadosUsuario: novoUsuario });
    });

    test('deve chamar o repository com os dados exatos recebidos no body', async () => {
      // Arrange: dados com campos extras para garantir que nada é filtrado
      const dadosCompletos = {
        nome: 'Ana Costa',
        email: 'ana@email.com',
        senha: 'senhaSegura',
      };

      repository.salvar.mockResolvedValue(undefined);

      const resultadoCriacao = await controller.criarUsuario(dadosCompletos);

      // Assert: verifica o resultado
      expect(resultadoCriacao).toEqual({ dadosUsuario: dadosCompletos });

      // Assert: verifica que os dados são passados integralmente ao repository
      expect(repository.salvar).toHaveBeenCalledWith(dadosCompletos);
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
