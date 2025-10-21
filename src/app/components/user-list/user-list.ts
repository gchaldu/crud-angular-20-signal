import { Component, inject } from '@angular/core';
import { UserService } from '../../service/user-service';

@Component({
  selector: 'app-user-list',
  imports: [],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserList {
  userService = inject(UserService)

  users = this.userService.users

  // Método para eliminar un usuario
  deleteUser(id: number) {
    if (confirm('¿Estás seguro de que quieres eliminar a este usuario?')) {
      this.userService.delete(id).subscribe(() => {
        console.log(`Usuario con id ${id} eliminado.`);
      });
    }
  }

  // Método para seleccionar un usuario para edición
  editUser(user: any) {
    this.userService.selectUserToEdit(user);
  }
}
