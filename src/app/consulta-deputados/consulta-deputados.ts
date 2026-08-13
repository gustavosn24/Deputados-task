import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DeputadoService } from '../deputado-service';
import { Deputado } from '../deputado';

@Component({
  selector: 'app-consulta-deputados',
  imports: [ReactiveFormsModule],
  templateUrl: './consulta-deputados.html',
  styleUrl: './consulta-deputados.scss',
})
export class ConsultaDeputados {
  readonly #deputadoService = inject(DeputadoService)
  protected deputados =
    signal<Deputado[]>([])

  // Formulário de busca por partido, com validação obrigatória e mínimo de 2 caracteres
  protected formBusca = new FormGroup({
    siglaPartido: new FormControl('', [Validators.required, Validators.minLength(2)])
  })

  constructor() {
    this.#deputadoService.obterTodos().subscribe(
      res => {
        this.deputados.set(res.dados)
      })
  }

  buscar() {
    if (this.formBusca.invalid) {
      this.formBusca.markAllAsTouched()
      return
    }

    const siglaPartido = this.formBusca.value.siglaPartido!

    this.#deputadoService.obterPorPartido(siglaPartido).subscribe(
      res => {
        this.deputados.set(res.dados)
      })
  }
}
