import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './topbar.component.html',
  styles: []
})
export class TopbarComponent {
  @Input() title: string = '';
  @Input() breadcrumb: string = '';
  @Input() showAddButton: boolean = false;
  @Input() addButtonText: string = '';
}
