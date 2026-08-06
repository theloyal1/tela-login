import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

interface Usuario {
  id: string;
  nome: string;
  email: string;
  senha: string;
}

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent implements OnInit {
  form!: FormGroup;
  isLoginMode: boolean = true;

  constructor(private fb: FormBuilder, private router: Router) {}

  setUpForm(): void {
    this.form = this.fb.group({
      name: [''],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  toggleMode(): void {
    this.isLoginMode = !this.isLoginMode;
    this.setUpForm();
  }

  getUsuario(): Usuario {
    const dados = localStorage.getItem('usuario');
    return dados? JSON.parse(dados) : { id: '', nome: '', email: '', senha: '' };
  }

  setUsuario(lista: Usuario[]): void {
    localStorage.setItem('usuario', JSON.stringify(lista));
  }

  onSubmit(): void {
    console.log("Formulário enviado: ", this.form.value);
    if (this.form.invalid) {
      return console.log("Erro: ", this.form.errors);
    }
    const usuario = this.getUsuario();
    this.setUsuario([usuario]);
  }

  ngOnInit(): void {
    this.setUpForm();
  }
}
