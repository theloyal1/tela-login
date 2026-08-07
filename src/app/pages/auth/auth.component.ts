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

  getUsuarios(): Usuario[] {
    const dados = localStorage.getItem('usuarios');
    return dados ? JSON.parse(dados) : [];
  }

  setUsuario(lista: Usuario[]): void {
    localStorage.setItem('usuarios', JSON.stringify(lista));
  }

  onSubmit(): void {
    // Verifica se o formulário e válido
    if (this.form.invalid) {
      console.log("Erro:", this.form.errors);
      console.log(this.form.value);
      return;
    }

    const { name, email, password } = this.form.value;
    const usuarios = this.getUsuarios();

    // ========== LOGIN ===========
    if (this.isLoginMode) {
      const usuario = usuarios.find(
        u => u.email === email && u.senha === password
      );

      if (!usuario) {
        alert("Email ou senha incorretos.");
        return;
      }

      console.log("Login bem-sucedido:", usuario);
      localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
      this.router.navigate(['/home']);
      return;
    }

    // ========== CADASTRO ===========

    const usuarioExistente = usuarios.some(u => u.email === email);
    if (usuarioExistente) {
      alert("Email já cadastrado.");
      return;
    }

    const novoUsuario: Usuario = {
      id: (usuarios.length + 1).toString(),
      nome: name,
      email: email,
      senha: password
    };

    usuarios.push(novoUsuario);
    this.setUsuario(usuarios);
    alert("Cadastro realizado com sucesso!");
    // Depois do cadastro, volta para o login
    this.isLoginMode = true;
    this.setUpForm();
  }

  ngOnInit(): void {
    this.setUpForm();
  }
}
