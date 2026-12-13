import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UsersService } from '../../shared/services/users';
import { User } from '../../shared/models/user.model';
import { UserRole } from '../../shared/types/railway.types';

@Component({
  selector: 'rw-registration',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './registration.html',
  styleUrl: './registration.scss'
})
export class Registration implements OnInit {
  form!: FormGroup;
  serverError = '';

  constructor(
    private usersService: UsersService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = new FormGroup(
      {
        email: new FormControl(
          null,
          [Validators.required, Validators.email],
          [this.forbiddenEmails.bind(this)]
        ),
        password: new FormControl(null, [Validators.required, Validators.minLength(6)]),
        confirmPassword: new FormControl(null, [Validators.required]),
        name: new FormControl(null, [Validators.required]),
        agree: new FormControl(false, [Validators.requiredTrue])
      },
      { validators: this.passwordsMatchValidator } // Кросс-валидатор совпадения паролей
    );
  }

  passwordsMatchValidator(group: AbstractControl): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;

    if (password && confirmPassword && password !== confirmPassword) {
      return { passwordsMismatch: true };
    }
    return null;
  }

  forbiddenEmails(control: AbstractControl): Promise<ValidationErrors | null> {
    return new Promise((resolve) => {
      this.usersService.getUserByEmail(control.value).subscribe({
        next: (user: User | undefined) => {
          if (user) {
            resolve({ forbiddenEmail: true });
          } else {
            resolve(null);
          }
        },
        error: () => resolve(null)
      });
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      return;
    }

    const { email, password, name } = this.form.value;
    const newUser = new User(email, password, name, UserRole.User);

    this.usersService.createNewUser(newUser).subscribe({
      next: () => {
        void this.router.navigate(['/login'], {
          queryParams: { nowCanLogin: true }
        });
      },
      error: () => {
        this.serverError = 'Не удалось зарегистрироваться. Проверьте соединение с сервером.';
      }
    });
  }
}
