import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';


@Injectable({ providedIn: 'root' })
export class UsersService {
  private apiUrl = 'https://localhost:7132/api/pruebatecnica';

  constructor(private http: HttpClient) {}

    getUsers() {
    return this.http.get<any[]>(`${this.apiUrl}/users`).pipe(
        map((res: any) => {
        return Array.isArray(res) && Array.isArray(res[0]) ? res[0] : res;
        })
    );
    }
}
