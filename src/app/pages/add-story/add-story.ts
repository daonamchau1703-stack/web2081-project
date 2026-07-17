import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms'
import { Title } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';


@Component({
  selector: 'app-add-story',
  imports: [ReactiveFormsModule],
  templateUrl: './add-story.html',
  styleUrl: './add-story.css',
})
export class AddStory {
  addForm: FormGroup;

  loading = false;

  success = "";
  error = "";

  get title(){
    return this.addForm.get('title')
  }
    get author(){
    return this.addForm.get('author')
  }
    get views(){
    return this.addForm.get('views')
  }

  constructor(private fb: FormBuilder, private http: HttpClient,) {
    this.addForm = this.fb.group({
      title: ["", [Validators.required, Validators.minLength(3)]],
      author: "",
      views: ["", [Validators.min(0)]]
    })
  }

  submitForm() {
      console.log(this.addForm.value);
       this.loading = true;
      this.error = "";
      this.success = "";

     this.http
  .post('http://localhost:3001/stories', this.addForm.value)
  .subscribe({
    next: () => {
      this.loading = false;
      this.success = 'Thêm thành công';
      this.addForm.reset();
    },
    error: () => {
      this.loading = false;
      this.error = 'Có lỗi xảy ra';
    }
  });
        this.addForm.reset();

  }
}
