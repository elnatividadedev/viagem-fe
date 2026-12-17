import { Service, inject } from '@angular/core';

import { Observable } from 'rxjs'
import { Origem } from '../models/origem'
import { HttpClient } from '@angular/common/http';


@Service()
export class OrigemService {

    private httpClient = inject(HttpClient)

    constructor(){}

    private url = 'http://10.52.133.104:1317'

    


    getList(skip:number, limit:number): Observable<Origem[]> {
        return this.httpClient.get<Origem[]>(
            this.url + '/api/v1/origem?skip='+ skip +'&limit='+ limit
        )
    }

    get(id:number): Observable<Origem>{
        return this.httpClient.get<Origem>(
            this.url + '/api/v1/origem/'+ id
        )
    }

    post(origem: Origem): Observable<Origem> {
        return this.httpClient.post<Origem>(
            this.url + '/api/v1/origem/', origem

        )

    }

    put(origem: Origem): Observable<Origem> {
        return this.httpClient.put<Origem>(
            this.url + '/api/v1/origem/', origem

        )

    }

    delete(origem: Origem): Observable<Origem> {
        return this.httpClient.delete<Origem>(
            this.url + '/api/v1/origem/'+ origem.id
        )
    }

}
