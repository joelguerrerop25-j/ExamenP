import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-curso',
  templateUrl: './curso.page.html',
  styleUrls: ['./curso.page.scss'],
})
export class CursoPage implements OnInit {

  cursoForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.cursoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(5)]],
      instructor: ['', Validators.required],
      duracion: ['', [Validators.required, Validators.min(6)]],
      cupos: ['', [Validators.required, Validators.min(1)]]
    });
  }

  guardar() {
    if (this.cursoForm.invalid) {
      console.log('Formulario inválido');
      return;
    }

    console.log('📚 CURSO REGISTRADO:');
    console.log(this.cursoForm.value);
  }
}
