import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, Input, OnChanges, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Animal } from './animal.model';
import { Area } from './localizacao.model';
import { PesagemAnimal, PesagemService } from './pesagem.service';

interface PontoGrafico { rotulo: string; valor: number; x: number; y: number; }

@Component({
  selector: 'app-pesagem-animais',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pesagem-animais.component.html',
  styleUrls: ['./pesagem-animais.component.css', './pesagem-animais-layout.component.css']
})
export class PesagemAnimaisComponent implements OnChanges {
  @Input() animais: Animal[] = [];
  @Input() areas: Area[] = [];
  private readonly service = inject(PesagemService);

  filtroBrinco = '';
  filtroAreaId: number | null = null;
  filtroLote = '';
  filtroPastoId: number | null = null;
  dataPesagem = this.dataHoje();
  pesos: Record<number, number | null> = {};
  pesagens: PesagemAnimal[] = [];
  salvandoId: number | null = null;
  mensagem = '';
  erro = '';
  modoGrafico: 'ANIMAL' | 'LOTE' = 'ANIMAL';
  graficoAnimalId: number | null = null;
  graficoLote = '';

  ngOnChanges(): void {
    if (!this.pesagens.length) this.carregar();
  }

  get lotes(): { chave: string; nome: string }[] {
    const mapa = new Map<string, string>();
    for (const animal of this.animais.filter(a => a.status === 'ATIVO')) {
      const chave = this.loteDoAnimal(animal);
      if (chave) mapa.set(chave, animal.numeroNotaFiscal ? `NF ${animal.numeroNotaFiscal}` : `Lote ${chave}`);
    }
    return [...mapa].map(([chave, nome]) => ({ chave, nome })).sort((a,b) => a.nome.localeCompare(b.nome));
  }

  get pastos(): { id: number; nome: string }[] {
    const mapa = new Map<number, string>();
    for (const animal of this.animais.filter(a => a.status === 'ATIVO' && a.pastoId && a.pastoNome)) {
      mapa.set(animal.pastoId!, animal.pastoNome!);
    }
    return [...mapa].map(([id, nome]) => ({ id, nome })).sort((a,b) => a.nome.localeCompare(b.nome));
  }

  get animaisFiltrados(): Animal[] {
    const termo = this.filtroBrinco.trim().toLowerCase();
    return this.animais.filter(animal => animal.id && animal.status === 'ATIVO'
      && (!termo || animal.brinco.toLowerCase().includes(termo))
      && (!this.filtroAreaId || animal.areaId === this.filtroAreaId)
      && (!this.filtroLote || this.loteDoAnimal(animal) === this.filtroLote)
      && (!this.filtroPastoId || animal.pastoId === this.filtroPastoId));
  }

  get pesagensFiltradas(): PesagemAnimal[] {
    const ids = new Set(this.animaisFiltrados.map(a => a.id));
    return this.pesagens.filter(p => ids.has(p.animalId));
  }

  get pontosGrafico(): PontoGrafico[] {
    let valores: { data: string; peso: number }[] = [];
    if (this.modoGrafico === 'ANIMAL' && this.graficoAnimalId) {
      valores = this.pesagens.filter(p => p.animalId === this.graficoAnimalId).map(p => ({ data:p.dataPesagem, peso:p.peso }));
    } else if (this.modoGrafico === 'LOTE' && this.graficoLote) {
      const ids = new Set(this.animais.filter(a => this.loteDoAnimal(a) === this.graficoLote).map(a => a.id));
      const porData = new Map<string, number[]>();
      for (const p of this.pesagens.filter(item => ids.has(item.animalId))) porData.set(p.dataPesagem, [...(porData.get(p.dataPesagem) ?? []), p.peso]);
      valores = [...porData].map(([data,pesos]) => ({ data, peso:pesos.reduce((s,p)=>s+p,0)/pesos.length }));
    }
    valores.sort((a,b) => a.data.localeCompare(b.data));
    if (!valores.length) return [];
    const minimo = Math.min(...valores.map(v=>v.peso));
    const maximo = Math.max(...valores.map(v=>v.peso));
    const amplitude = Math.max(maximo-minimo, 1);
    return valores.map((v,i) => ({
      rotulo: this.formatarData(v.data), valor:v.peso,
      x: valores.length === 1 ? 50 : 8 + (i/(valores.length-1))*84,
      y: 82 - ((v.peso-minimo)/amplitude)*64
    }));
  }

  get linhaGrafico(): string { return this.pontosGrafico.map(p => `${p.x},${p.y}`).join(' '); }
  get variacaoGrafico(): number | null {
    const pontos=this.pontosGrafico;
    return pontos.length>1 ? pontos.at(-1)!.valor-pontos[0].valor : null;
  }

  carregar(): void {
    this.service.listar().subscribe({next:d=>this.pesagens=d,error:()=>this.erro='Não foi possível carregar o histórico de pesagens.'});
  }

  salvar(animal: Animal): void {
    const peso = animal.id ? Number(this.pesos[animal.id]) : 0;
    if (!animal.id || !this.dataPesagem || !Number.isFinite(peso) || peso <= 0) { this.erro='Informe a data e um peso maior que zero.'; return; }
    this.erro='';this.mensagem='';this.salvandoId=animal.id;
    this.service.criar(animal.id,this.dataPesagem,peso).subscribe({
      next:()=>{this.pesos[animal.id!]=null;this.salvandoId=null;this.mensagem=`Pesagem do brinco ${animal.brinco} registrada.`;animal.peso=peso;this.carregar();},
      error:(e:HttpErrorResponse)=>{this.salvandoId=null;this.erro=e.error?.mensagem||'Não foi possível registrar a pesagem.';}
    });
  }

  excluirPesagem(pesagem: PesagemAnimal): void {
    if (!confirm(`Excluir a pesagem de ${this.formatarData(pesagem.dataPesagem)} do brinco ${pesagem.brinco}?`)) return;
    this.service.excluir(pesagem.id).subscribe({next:()=>{this.mensagem='Pesagem excluída.';this.carregar();},error:()=>this.erro='Não foi possível excluir a pesagem.'});
  }

  loteDoAnimal(animal: Animal): string {
    if (animal.numeroNotaFiscal) return `nf:${animal.numeroNotaFiscal}`;
    const partes=animal.brinco.match(/^(.+)-\d+$/);
    return partes ? `prefixo:${partes[1]}` : '';
  }

  nomeLoteAnimal(animal: Animal): string {
    if (animal.numeroNotaFiscal) return `NF ${animal.numeroNotaFiscal}`;
    const chave=this.loteDoAnimal(animal);
    return chave.startsWith('prefixo:') ? `Lote ${chave.slice(8)}` : 'Individual';
  }

  dataUltimaPesagem(animal: Animal): string | null {
    if (!animal.id) return null;
    const datas = this.pesagens.filter(p => p.animalId === animal.id).map(p => p.dataPesagem).sort((a,b) => b.localeCompare(a));
    return datas[0] ?? null;
  }

  formatarData(data:string):string { const [a,m,d]=data.slice(0,10).split('-');return `${d}/${m}/${a}`; }
  private dataHoje():string { const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
}
