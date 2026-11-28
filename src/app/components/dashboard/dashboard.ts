import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalysisService } from '../../services/analysis';
import { AnalysisResponse } from '../../models/invoice.model';
import { FileUploadComponent } from '../file-upload/file-upload';
import { AnalysisResultsComponent } from '../analysis-results/analysis-results';
import { LoadingSpinnerComponent } from '../shared/loading-spinner/loading-spinner';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FileUploadComponent, AnalysisResultsComponent, LoadingSpinnerComponent],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {
  isLoading = false;
  analysisData: AnalysisResponse | null = null;
  error: string | null = null;

  constructor(
    private analysisService: AnalysisService,
    private cdr: ChangeDetectorRef
  ) { }

  onFileSelected(file: File) {
    this.isLoading = true;
    this.error = null;
    console.log('🚀 Uploading file:', file.name);

    this.analysisService.uploadFile(file)
      .pipe(finalize(() => {
        console.log('🏁 Request completed (finalize)');
        this.isLoading = false;
        this.cdr.detectChanges(); // Force UI update
      }))
      .subscribe({
        next: (response) => {
          console.log('✅ Analysis Data Received:', response);
          this.analysisData = response;
          this.cdr.detectChanges(); // Force UI update
        },
        error: (err) => {
          console.error('❌ Upload failed:', err);
          this.error = `Analysis failed. Please check console. (${err.statusText || err.message})`;
          this.cdr.detectChanges(); // Force UI update
        }
      });
  }

  reset() {
    this.analysisData = null;
    this.error = null;
  }
}
