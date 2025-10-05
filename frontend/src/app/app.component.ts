import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Message } from './models/message.model';
import { Status } from './models/status.model';

/**
 * Root component for POC
 * Tests backend connection with two simple endpoints
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  message: string = '';
  status: Status | null = null;
  error: string = '';

  private readonly API_URL = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    console.log('Angular app initialized');
  }

  /**
   * Call /api/hello endpoint
   */
  testHello(): void {
    this.clearMessages();
    console.log('🔄 Calling /api/hello...');

    this.http.get<Message>(`${this.API_URL}/hello`).subscribe({
      next: (response) => {
        this.message = response.text;
        console.log('✅ Success:', response);
      },
      error: (err) => {
        this.error = 'Failed to connect to backend';
        console.error('❌ Error:', err);
      }
    });
  }

  /**
   * Call /api/status endpoint
   */
  testStatus(): void {
    this.clearMessages();
    console.log('🔄 Calling /api/status...');

    this.http.get<Status>(`${this.API_URL}/status`).subscribe({
      next: (response) => {
        this.status = response;
        console.log('✅ Success:', response);
      },
      error: (err) => {
        this.error = 'Failed to connect to backend';
        console.error('❌ Error:', err);
      }
    });
  }

  private clearMessages(): void {
    this.message = '';
    this.status = null;
    this.error = '';
  }
}
