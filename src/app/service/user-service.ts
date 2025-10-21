import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:3000/users';

  private usersState = signal<any[]>([]);
  //Señal para usuarios en edición
  private userToEditState = signal<any | null>(null);

  //Selectores públicos
  public users = this.usersState.asReadonly();
  public userToEdit = this.userToEditState.asReadonly();

  constructor(private http: HttpClient){
   this.loadInitialUsers()
  }

  private loadInitialUsers() {
    this.http.get<any[]>(this.apiUrl).subscribe(data => {
      this.usersState.set(data);
    });
  }

  post(user: any):Observable<any>{
    return this.http.post(this.apiUrl, user).pipe(
      tap( newUser => {
        this.usersState.update(currentUsers => [...currentUsers, newUser])
      })
    )
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.usersState.update(currentUsers =>
          currentUsers.filter(user => user.id !== id)
        );
      })
    );
  }

  update(userToUpdate: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${userToUpdate.id}`, userToUpdate).pipe(
      tap(updatedUser => {
        this.usersState.update(currentUsers =>
          currentUsers.map(user =>
            user.id === updatedUser.id ? updatedUser : user
          )
        );
      })
    );
  }

  // --- MÉTODOS PARA CONTROLAR LA EDICIÓN ---
  selectUserToEdit(user: any) {
    this.userToEditState.set(user);
  }

  clearUserToEdit() {
    this.userToEditState.set(null);
  }

}
