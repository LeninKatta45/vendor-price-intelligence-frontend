import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { LineItemVerdict } from '../../../models/invoice.model';

@Component({
  selector: 'app-item-table',
  standalone: true,
  imports: [CommonModule, MatMenuModule, MatIconModule],
  templateUrl: './item-table.html',
  styleUrls: ['./item-table.css']
})
export class ItemTableComponent {
  @Input() items: LineItemVerdict[] = [];

  getStatusClass(status: string): string {
    switch (status) {
      case 'Overpaying': return 'status-red';
      case 'Slightly High': return 'status-yellow';
      case 'Good': case 'Great Deal': return 'status-green';
      default: return 'status-gray';
    }
  }

  openLink(url: string) {
    window.open(url, '_blank');
  }
}
