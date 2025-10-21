import { Component } from '@angular/core';
import { UserList } from "../../components/user-list/user-list";
import { UserRegister } from "../../components/user-register/user-register";

@Component({
  selector: 'app-user-page',
  imports: [UserList, UserRegister],
  templateUrl: './user-page.html',
  styleUrl: './user-page.css'
})
export class UserPage {

}
