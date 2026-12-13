import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';
import { UsersService } from '../../shared/services/users';
import { AuthService } from '../../shared/services/auth';
import { User } from '../../shared/models/user.model';
import { AlertMessage } from '../../shared/types/railway.types';

@Component({
  selector: 'rw-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login implements OnInit {
  form!: FormGroup;
  message: AlertMessage = { type: 'danger', text: '' };

  constructor(
    private usersService: UsersService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Проверяем, не перешел ли пользователь только что со страницы регистрации
    this.route.queryParams.subscribe((params: Params) => {
      if (params['nowCanLogin']) {
        this.showMessage('Теперь вы можете войти в систему, используя свои данные.', 'success');
      }
    });

    this.form = new FormGroup({
      email: new FormControl(null, [Validators.required, Validators.email]),
      password: new FormControl(null, [Validators.required, Validators.minLength(6)])
    });
  }

  private showMessage(text: string, type: 'success' | 'danger' | 'warning' = 'danger'): void {
    this.message = { type, text };
    window.setTimeout(() => {
      this.message.text = '';
    }, 5000);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      return;
    }

    const { email, password } = this.form.value;

    this.usersService.getUserByEmail(email).subscribe({
      next: (user: User | undefined) => {
        if (user) {
          if (user.password === password) {
            this.message.text = '';
            this.authService.login(user);
            this.router.navigate(['/system', 'search']);
          } else {
            this.showMessage('Неверный пароль!');
          }
        } else {
          this.showMessage('Пользователь с таким email не найден.');
        }
      },
      error: () => {
        this.showMessage('Ошибка соединения с сервером (json-server не запущен).');
      }
    });
  }
}
