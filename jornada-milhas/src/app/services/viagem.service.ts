import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UsuarioViagem } from '../Models/viagem.model';

@Injectable({ providedIn: 'root' })
export class ViagemService {
  private apiUrl = 'https://localhost:7110/api/viagens'; // Troque o XXXX pela porta da sua API no Visual Studio

  constructor(private http: HttpClient) { }

  salvar(dados: UsuarioViagem) {
    return this.http.post(this.apiUrl, dados);
  }
}