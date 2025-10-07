import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable()
export class ApiComponentService {
 constructor(
        private http: HttpClient
    ){}

    private apiUrl = 'api';

     getItems(): Observable<any[]> {
        return this.http.get<any[]>(this.apiUrl+"/listBarang")
    }

    deleteBarang(id: number): Observable<any>{
        return this.http.get(this.apiUrl+"/deleteBarang/"+id)
    }
}