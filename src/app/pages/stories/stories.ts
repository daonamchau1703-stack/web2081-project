import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

interface story {
  id: number;
  title: string;
  author: string;
  views: number;
}

@Component({
  selector: 'app-stories',
  imports: [],
  templateUrl: './stories.html',
  styleUrl: './stories.css',
})
export class Stories {
  stories: story[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<story[]>('http://localhost:3001/stories').subscribe({
      next: (data) => {
        console.log(data);
        this.stories = data;
      },
      error: () => {
        console.log("error");
      },
    });
  }
  deleteStory(id: number) {
    if(!confirm("Bạn có chắc muốn xóa truyện này không?")) return;
    this.http.delete<story[]>(`http://localhost:3001/stories/${id}`).subscribe({
      next: (data) => {
        console.log(data);
        this.stories = this.stories.filter((story) => story.id !== id);
        alert("Xóa thành công");
      },
      error: () => {
        console.log("error");
      },
    });
  }
}
