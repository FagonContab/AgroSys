import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PesagemAnimal {
  id: number;
  animalId: number;
  dataPesagem: string;
  peso: number;
  brinco: string;
  animalNome: string | null;
  areaId: number | null;
  areaNome: string | null;
  inscricao: string | null;
  numeroNotaFiscal: string | null;
}

@Injectable({ providedIn: 'root' })
export class PesagemService {
  private readonly http = inject(HttpClient);
  listar(): Observable<PesagemAnimal[]> { return this.http.get<PesagemAnimal[]>('/api/pesagens'); }
  criar(animalId: number, dataPesagem: string, peso: number): Observable<{id:number}> {
    return this.http.post<{id:number}>('/api/pesagens', { animalId, dataPesagem, peso });
  }
  excluir(id: number): Observable<void> { return this.http.delete<void>(`/api/pesagens/${id}`); }
}
