import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AnalysisResponse } from '../models/invoice.model';

@Injectable({
  providedIn: 'root'
})
export class AnalysisService {
  private apiUrl = 'http://127.0.0.1:8000/api/v1/analysis';

  constructor(private http: HttpClient) { }

  uploadFile(file: File): Observable<AnalysisResponse> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<AnalysisResponse>(`${this.apiUrl}/upload`, formData);
  }
}
