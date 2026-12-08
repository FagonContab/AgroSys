import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { EventoAgenda } from './agenda.service';

interface DiaCalendario {
  data: Date;
  chave: string;
  numero: number;
  foraDoMes: boolean;
  hoje: boolean;
  eventos: EventoAgenda[];
}

@Component({
  selector: 'app-agenda-calendario',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './agenda-calendario.component.html',
  styleUrl: './agenda-calendario.component.css'
})
export class AgendaCalendarioComponent {
  @Input() eventos: EventoAgenda[] = [];
  @Output() fechar = new EventEmitter<void>();
  @Output() novo = new EventEmitter<string>();
  @Output() editar = new EventEmitter<EventoAgenda>();
  @Output() alterarStatus = new EventEmitter<EventoAgenda>();
  @Output() excluir = new EventEmitter<EventoAgenda>();

  visualizacao: 'SEMANA' | 'MES' = 'SEMANA';
  referencia = this.inicioDoDia(new Date());
  readonly nomesDias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  get tituloPeriodo(): string {
    if (this.visualizacao === 'MES') {
      const texto = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(this.referencia);
      return texto.charAt(0).toUpperCase() + texto.slice(1);
    }
    const inicio = this.inicioSemana(this.referencia);
    const fim = this.somarDias(inicio, 6);
    const inicioTexto = this.formatarDataCurta(inicio);
    const fimTexto = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(fim);
    return `${inicioTexto} — ${fimTexto}`;
  }

  get dias(): DiaCalendario[] {
    const datas = this.visualizacao === 'SEMANA' ? this.datasSemana() : this.datasMes();
    const mesReferencia = this.referencia.getMonth();
    return datas.map(data => ({
      data,
      chave: this.chaveData(data),
      numero: data.getDate(),
      foraDoMes: this.visualizacao === 'MES' && data.getMonth() !== mesReferencia,
      hoje: this.chaveData(data) === this.chaveData(new Date()),
      eventos: this.eventos
        .filter(evento => evento.dataEvento.slice(0, 10) === this.chaveData(data))
        .sort((a, b) => a.dataEvento.localeCompare(b.dataEvento))
    }));
  }

  selecionarVisualizacao(tipo: 'SEMANA' | 'MES'): void {
    this.visualizacao = tipo;
  }

  navegar(direcao: -1 | 1): void {
    this.referencia = this.visualizacao === 'SEMANA'
      ? this.somarDias(this.referencia, direcao * 7)
      : new Date(this.referencia.getFullYear(), this.referencia.getMonth() + direcao, 1);
  }

  irParaHoje(): void {
    this.referencia = this.inicioDoDia(new Date());
  }

  criarNoDia(dia: DiaCalendario): void {
    this.novo.emit(`${dia.chave}T08:00`);
  }

  horario(evento: EventoAgenda): string {
    return evento.dataEvento.slice(11, 16);
  }

  private datasSemana(): Date[] {
    const inicio = this.inicioSemana(this.referencia);
    return Array.from({ length: 7 }, (_, indice) => this.somarDias(inicio, indice));
  }

  private datasMes(): Date[] {
    const primeiro = new Date(this.referencia.getFullYear(), this.referencia.getMonth(), 1);
    const inicio = this.inicioSemana(primeiro);
    return Array.from({ length: 42 }, (_, indice) => this.somarDias(inicio, indice));
  }

  private inicioSemana(data: Date): Date {
    return this.somarDias(this.inicioDoDia(data), -data.getDay());
  }

  private inicioDoDia(data: Date): Date {
    return new Date(data.getFullYear(), data.getMonth(), data.getDate());
  }

  private somarDias(data: Date, dias: number): Date {
    return new Date(data.getFullYear(), data.getMonth(), data.getDate() + dias);
  }

  private chaveData(data: Date): string {
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const dia = String(data.getDate()).padStart(2, '0');
    return `${ano}-${mes}-${dia}`;
  }

  private formatarDataCurta(data: Date): string {
    return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' }).format(data);
  }
}
