import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../service/user-service';

@Component({
  selector: 'app-user-register',
  imports: [ReactiveFormsModule],
  templateUrl: './user-register.html',
  styleUrl: './user-register.css'
})
export class UserRegister {

  private fb = inject(FormBuilder)
  userService = inject(UserService)

  isEditMode = signal(false);
  private userToEdit: any | null = null;

  form = this.fb.group(
    {
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['12234', [Validators.required]],
      email:['pepe@gmail.com', Validators.email]
    }
  )


  constructor(){
    effect(() => {
      this.userToEdit = this.userService.userToEdit();
      if (this.userToEdit) {
        this.isEditMode.set(true);
        // Rellenamos el formulario con los datos del usuario (sin la contraseña)
        this.form.patchValue({
          username: this.userToEdit.username,
          email: this.userToEdit.email,
          password: ''
        });
      } else {
        this.isEditMode.set(false);
        this.form.reset();
      }
    });
  }

  handleSubmit(){
    console.log(this.form.valid);
    if(this.form.invalid){
      return; 
    }
    const user = this.form.value;
    console.log(user);
  }


  saveUser() {
    if (this.form.invalid) {
      return;
    }
    const formValue = this.form.value;

    if (this.isEditMode() && this.userToEdit) {
      // --- MODO EDICIÓN ---
      const updatedUser = { ...this.userToEdit, ...formValue };
      this.userService.update(updatedUser).subscribe(() => {
        console.log("Usuario actualizado");
        this.userService.clearUserToEdit(); // Limpiamos el estado de edición
      });
    } else {
      // --- MODO CREACIÓN ---
      this.userService.post(formValue).subscribe(() => {
        console.log("Usuario registrado");
        this.form.reset();
      });
    }
  }

  cancelEdit() {
    this.userService.clearUserToEdit();
  }
}
