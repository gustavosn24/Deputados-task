import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DeputadoResponse } from './deputado';

@Injectable({ providedIn: 'root' })
export class DeputadoService {
    readonly API = 'https://dadosabertos.camara.leg.br/api/v2'
    readonly #http = inject(HttpClient)

    obterTodos(): Observable<DeputadoResponse> {
        return this.#http.get<DeputadoResponse>(
            `${this.API}/deputados?ordem=ASC&ordenarPor=nome`)
    }

    // Novo método: consulta com parâmetro (sigla do partido)
    obterPorPartido(siglaPartido: string): Observable<DeputadoResponse> {
        return this.#http.get<DeputadoResponse>(
            `${this.API}/deputados?siglaPartido=${siglaPartido}&ordem=ASC&ordenarPor=nome`)
    }
}
