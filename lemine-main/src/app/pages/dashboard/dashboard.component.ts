import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TopbarComponent } from '../../components/topbar/topbar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, TopbarComponent],
  templateUrl: './dashboard.component.html',
  styles: []
})
export class DashboardComponent {
  currentDate = 'Lundi 7 avril 2025 · 14h32';
}
