import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalysisResponse } from '../../../models/invoice.model';

@Component({
  selector: 'app-summary-cards',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './summary-cards.html',
  styleUrls: ['./summary-cards.css']
})
export class SummaryCardsComponent {
  @Input() data!: AnalysisResponse;

  get totalSpend(): number {
    return this.data.extraction.items.reduce((sum, item) => sum + item.total_price, 0);
  }

  get totalSavings(): number {
    return this.data.strategy?.total_savings || 0;
  }
}
