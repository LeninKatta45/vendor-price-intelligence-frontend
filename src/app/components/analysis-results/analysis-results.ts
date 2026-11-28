import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalysisResponse } from '../../models/invoice.model';
import { SummaryCardsComponent } from './summary-cards/summary-cards';
import { ItemTableComponent } from './item-table/item-table';
import { NegotiationCardComponent } from './negotiation-card/negotiation-card';

@Component({
  selector: 'app-analysis-results',
  standalone: true,
  imports: [CommonModule, SummaryCardsComponent, ItemTableComponent, NegotiationCardComponent],
  templateUrl: './analysis-results.html',
  styleUrls: ['./analysis-results.css']
})
export class AnalysisResultsComponent {
  @Input() data!: AnalysisResponse;
}
