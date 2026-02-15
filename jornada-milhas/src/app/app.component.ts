import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ViagemService } from './services/viagem.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common'; // Importante para o @for
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { SucessoDialogComponent } from './components/sucesso-dialog/sucesso-dialog.component';
import { ErroDialogComponent } from './components/erro-dialog/erro-dialog.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ErroDialogComponent,
    SucessoDialogComponent,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatDialogModule,
    ReactiveFormsModule,
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatRadioModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  isSaving = false; // Variável para controlar o Spinner
  title = 'jornada-milhas'; // Adicione esta linha aqui
  viagemForm!: FormGroup;
  estados = ['São Paulo', 'Rio de Janeiro', 'Minas Gerais'];

  constructor(
    private fb: FormBuilder,
    private viagemService: ViagemService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar // 3. Injetado o serviço no constructor
  ) {}

  ngOnInit(): void {
    // Inicializa o formulário com os campos que criamos no Banco/API
    this.viagemForm = this.fb.group({
      nomeCompleto: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      estadoDestino: ['', Validators.required],
      dataViagem: [null, Validators.required],
      tipoPassagem: [1, Validators.required], // 1 para Econômica
      aceitaNotificacoes: [false],
    });
  }

  

  onSubmit(): void {
    if (this.viagemForm.valid) {
      this.isSaving = true;
      const dados = this.viagemForm.value;

      this.viagemService.salvar(dados).subscribe({
        next: (res) => {
          this.isSaving = false;
          console.log('Sucesso!', res);
          this.dialog.open(SucessoDialogComponent, {
            width: '400px',
            disableClose: true, // Obriga o usuário a clicar no botão para fechar
          });
          this.viagemForm.reset(); // Limpa o formulário
        },
        error: (err) => {
          this.isSaving = false; // Importante para liberar o botão em caso de erro
          console.error('Erro ao salvar:', err);
          this.dialog.open(ErroDialogComponent, {
            width: '400px',
            panelClass: 'dialog-error-custom',
          });
        }, // Fechamento do bloco error
      }); // Fechamento do subscribe
    }
  }
}
