import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface storyData {
  title: string;

}

@Injectable({
  providedIn: 'root'
})
export class StoryService {


    apiUrl = 'http://localhost:3001/stories';

  constructor(private http: HttpClient) { }


  getStories() {
    return this.http.get(this.apiUrl);
  }

  addStory(data: storyData) {
    return this.http.post(this.apiUrl, data);
  }

}

