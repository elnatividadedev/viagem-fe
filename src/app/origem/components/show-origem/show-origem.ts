import { Component, inject } from '@angular/core';
import { Origem } from '../../models/origem';
import { OrigemService } from '../../services/origem';


@Component({
  imports: [],
  selector: 'app-show-origem',
  styleUrl: './show-origem.css',
  templateUrl: './show-origem.html',
})

export class ShowOrigem {

  private origemService: OrigemService = inject(OrigemService)

  public origem: Origem = {} as Origem;

  public listOrigem: Origem[] = []

  constructor(){

    this.origemService.get(1).subscribe(
      {
        next: res => {
          this.origem = res
        },

        error: err => {
          console.log(err);
        }

      }
    )

    this.origemService.getList(1, 5).subscribe(
      {
        next: res => {
          this.listOrigem = res
        },

        error: err => {
          console.log(err);
        }

      }
    )

  }


}
