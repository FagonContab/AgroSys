import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Animal, EdicaoAnimalRelatorio, NotaEntradaAnimais } from './animal.model';

@Injectable({ providedIn: 'root' })
export class AnimalService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/animais';

  listar(busca = '', dataInicio = '', dataFim = ''): Observable<Animal[]> {
    const params = new HttpParams()
      .set('busca', busca)
      .set('dataInicio', dataInicio)
      .set('dataFim', dataFim);
    return this.http.get<Animal[]>(this.url, { params });
  }

  listarPorArea(areaId: number): Observable<Animal[]> {
    return this.http.get<Animal[]>(this.url, { params: new HttpParams().set('areaId', areaId) });
  }

  consultarEntradas(filtro: { notaFiscal: string; inicio: string; fim: string }): Observable<NotaEntradaAnimais[]> {
    const params = new HttpParams({ fromObject: filtro });
    return this.http.get<NotaEntradaAnimais[]>(`${this.url}/entradas`, { params });
  }

  criar(animal: Animal): Observable<Animal> {
    return this.http.post<Animal>(this.url, animal);
  }

  criarLote(lote: { quantidade: number; prefixoBrinco: string; numeroInicial: number; nome: string | null; especie: string; raca: string | null; sexo: string; dataNascimento: string | null; dataCompra: string | null; financeiroPendente: boolean; dataVencimentoCompra: string | null; contaPagamentoId: number | null; valorCompra: number | null; valorTotalNota: number | null; fornecedor: string | null; numeroNotaFiscal: string | null; pesoMedio: number; status: string; valorVenda: number | null; contaBancariaId: number | null; areaId: number; pastoId: number | null; observacoes: string | null }): Observable<{ quantidade: number; ids: number[]; prefixoBrinco?: string }> {
    return this.http.post<{ quantidade: number; ids: number[]; prefixoBrinco?: string }>(`${this.url}/lote`, lote);
  }

  atualizarLote(lote: Parameters<AnimalService['criarLote']>[0] & { animalIds: number[] }): Observable<{ quantidade: number }> {
    return this.http.put<{ quantidade: number }>(`${this.url}/lote`, lote);
  }

  criarLotesDaNota(lotes: Parameters<AnimalService['criarLote']>[0][]): ReturnType<AnimalService['criarLote']> {
    return this.http.post<{ quantidade: number; ids: number[]; prefixoBrinco?: string }>(`${this.url}/lote`, lotes);
  }

  transferir(animalIds: number[], pastoDestinoId: number): Observable<{ quantidade: number }> {
    return this.http.post<{ quantidade: number }>(`${this.url}/transferencia`, { animalIds, pastoDestinoId });
  }

  atualizar(id: number, animal: Animal): Observable<Animal> {
    return this.http.put<Animal>(`${this.url}/${id}`, animal);
  }

  atualizarRelatorio(id: number, edicao: EdicaoAnimalRelatorio): Observable<void> {
    return this.http.patch<void>(`${this.url}/${id}`, edicao);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
