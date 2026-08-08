// 1. IMPORTAÇÕES DE MÓDULOS E DEPENDÊNCIAS DO ANGULAR
import { Component } from '@angular/core'; // Importa o decorator @Component para definir a estrutura da classe
import { FormsModule } from '@angular/forms'; // Importa o módulo necessário para usar [(ngModel)] nos inputs do formulário
import { Tabela } from './tabela'; // Importa a classe/modelo Tabela que define os atributos de um alimento

// 2. DECORATOR DE COMPONENTE
@Component({
  selector: 'app-alimentacao-saudavel', // Nome da tag HTML customizada deste componente (<app-alimentacao-saudavel>)
  standalone: true, // Indica que este componente é independente e gerencia suas próprias importações
  imports: [FormsModule], // Habilita o uso de diretivas de formulário como ngModel dentro do template HTML
  templateUrl: './alimentacao-saudavel.html', // Caminho do arquivo HTML que define a interface visual
  styleUrl: './alimentacao-saudavel.css', // Caminho do arquivo CSS com os estilos visuais
})

// 3. CLASSE PRINCIPAL DO COMPONENTE
export class AlimentacaoSaudavel {

  // --- PROPRIEDADES / VARIÁVEIS DE ESTADO ---

  // Guarda o nome do alimento digitado no input (vinculado ao ngModel)
  alimento?: string;

  // Guarda o valor do alimento (aceita string temporariamente para ler o input do usuário)
  valor?: number | string;

  // Guarda a descrição do produto digitada no input
  descricaoProduto?: string;

  // Guarda o ID do alimento que está sendo editado no momento
  // Se for 'null', significa que nenhum item está em edição (modo de adição)
  idEditando?: number | null = null;

  // Array que armazena todos os alimentos cadastrados para exibição na tabela HTML
  listaTabela: Tabela[] = [];


  // --- MÉTODOS DE MANIPULAÇÃO DE DADOS (CRUD) ---

  /**
   * Adiciona um novo alimento ou salva as alterações de um alimento em edição
   */
  addTabela() {
    // Validação: Garante que todos os campos foram preenchidos antes de prosseguir
    if (!this.alimento || !this.descricaoProduto || this.valor === undefined || this.valor === '') {
      alert('Por favor, preencha todos os campos!');
      return; // Interrompe a execução caso algum campo esteja vazio
    }

    // VERIFICAÇÃO DO MODO: Edição vs Adição
    if (this.idEditando !== null) {
      // --- MODO EDIÇÃO ---
      // Localiza o índice do item dentro do array 'listaTabela' cujo idProduto é igual ao 'idEditando'
      const index = this.listaTabela.findIndex((elem) => elem.idProduto === this.idEditando);

      // Se encontrar o item na lista (índice diferente de -1), atualiza seus atributos com os novos dados
      if (index !== -1) {
        this.listaTabela[index].alimentoSaudavel = this.alimento;
        this.listaTabela[index].descricao = this.descricaoProduto;
        this.listaTabela[index].valorAlimento = Number(this.valor) || 0; // Converte string para número com fallback 0
      }

      // Finaliza o modo de edição resetando a variável de controle para null
      this.idEditando = null;

    } else {
      // --- MODO ADIÇÃO ---
      // Cria uma nova instância do objeto Tabela
      let tabela = new Tabela();

      // Gera um ID único baseado no timestamp atual (milissegundos desde 1970) para evitar duplicidade ao apagar
      tabela.idProduto = new Date().getTime();
      tabela.alimentoSaudavel = this.alimento;
      tabela.descricao = this.descricaoProduto;
      tabela.valorAlimento = Number(this.valor) || 0; // Converte a entrada para tipo numérico

      // Insere o novo alimento no final do array 'listaTabela'
      this.listaTabela.push(tabela);
    }

    // Limpa todos os campos do formulário para o próximo cadastro
    this.limparFormulario();
  }

  /**
   * Carrega os dados de um item da tabela de volta para os inputs do formulário para permitir alteração
   * @param elem Objeto do tipo Tabela passado pelo clique da linha na tabela HTML
   */
  prepararEdicao(elem: Tabela) {
    this.idEditando = elem.idProduto ?? null; // Armazena o ID para saber qual registro atualizar depois
    this.alimento = elem.alimentoSaudavel; // Preenche o campo de texto do alimento
    this.descricaoProduto = elem.descricao; // Preenche o campo de descrição
    this.valor = elem.valorAlimento; // Preenche o campo de valor
  }

  /**
   * Remove um único elemento do array baseado no seu ID
   * @param idProduto Identificador único do produto a ser removido
   */
  remover(idProduto: number) {
    // Cria um novo array mantendo apenas os itens com idProduto DIFERENTE do ID informado
    this.listaTabela = this.listaTabela.filter((elem) => elem.idProduto !== idProduto);

    // Se o usuário remover o item que estava editando no momento, cancela a edição
    if (this.idEditando === idProduto) {
      this.cancelarEdicao();
    }
  }

  /**
   * Cancela a operação de edição atual sem salvar nenhuma alteração
   */
  cancelarEdicao() {
    this.idEditando = null; // Reseta o estado de edição
    this.limparFormulario(); // Esvazia os campos
  }

  /**
   * Apaga todos os registros da tabela de uma só vez
   */
  limparTudo() {
    this.listaTabela = []; // Esvazia o array de itens
    this.cancelarEdicao(); // Cancela edições pendentes se houver
  }

  /**
   * Função utilitária privada para resetar as variáveis ligadas aos campos do formulário
   */
  private limparFormulario() {
    this.alimento = '';
    this.valor = '';
    this.descricaoProduto = '';
  }
}
