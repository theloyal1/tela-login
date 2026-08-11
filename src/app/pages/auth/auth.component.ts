import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

interface Usuario {
  id: string;
  name: string;
  email: string;
  password: string;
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

  constructor(private fb: FormBuilder, private router: Router, private authService: AuthService) {}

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
    if(this.form.invalid) return;

    const usuario: Usuario = {
      id: this.isLoginMode ? '' : this.generateId(),
      name: this.form.value.name,
      email: this.form.value.email,
      password: this.form.value.password
    };

    if(this.isLoginMode) {
      this.authService.login(usuario).subscribe({
        next: (result) => {
          if (result) {
            localStorage.setItem('usuarioLogado', JSON.stringify(result));
            this.router.navigate(['/home']);
          } else {
            alert("Email ou senha incorretos.");
          }
        }
      });
    } else {
      this.authService.cadastrar(usuario).subscribe({
        next: () => {
          alert("Cadastro realizado com sucesso!");
          this.isLoginMode = true;
          this.setUpForm();
        }
      });
    }
  }

  generateId(): string {
    return crypto.randomUUID();
  }

  ngOnInit(): void {
    this.setUpForm();
  }
}
