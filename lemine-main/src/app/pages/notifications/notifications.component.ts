import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TopbarComponent } from '../../components/topbar/topbar.component';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, TopbarComponent],
  templateUrl: './notifications.component.html',
  styles: [`
    .filter-bar { display:flex; gap:8px; padding:20px; border-bottom:1px solid var(--color-border); }
    .filter-btn { padding:6px 14px; border-radius:99px; border:1px solid var(--color-border); background:var(--color-surface); font-size:12px; font-family:var(--font); cursor:pointer; color:var(--color-text-secondary); font-weight:500; transition:all 0.15s; }
    .filter-btn:hover { background:var(--color-bg); }
    .filter-btn.active { background:var(--color-text-primary); color:white; border-color:var(--color-text-primary); }
    .notif-date-group { padding:12px 20px 6px; font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:0.08em; color:var(--color-text-muted); }
    .mark-all-btn { display:flex; align-items:center; gap:6px; padding:8px 14px; border-radius:var(--radius-md); border:1px solid var(--color-border); background:var(--color-surface); font-size:12.5px; font-family:var(--font); cursor:pointer; color:var(--color-text-secondary); font-weight:500; transition:all 0.15s; }
    .mark-all-btn:hover { background:var(--color-bg); color:var(--color-text-primary); }
    .notif-full-item { display:flex; align-items:flex-start; gap:14px; padding:14px 20px; border-bottom:1px solid var(--color-border); cursor:pointer; transition:background 0.1s; position:relative; }
    .notif-full-item:hover { background:#fafaf8; }
    .notif-full-item.unread { background:#fffcfb; }
    .notif-full-item.danger { border-left:3px solid var(--color-accent-red); }
    .notif-full-item.warning { border-left:3px solid var(--color-accent-amber); }
    .notif-full-item.success { border-left:3px solid var(--color-accent); }
    .notif-big-icon { width:40px; height:40px; border-radius:var(--radius-lg); display:flex; align-items:center; justify-content:center; flex-shrink:0; }
    .notif-big-icon.danger { background:var(--color-red-bg); color:var(--color-accent-red); }
    .notif-big-icon.warning { background:var(--color-amber-bg); color:var(--color-accent-amber); }
    .notif-big-icon.success { background:var(--color-teal-bg); color:var(--color-accent); }
    .notif-big-content { flex:1; }
    .notif-big-title { font-size:13.5px; font-weight:500; color:var(--color-text-primary); }
    .notif-big-desc { font-size:12px; color:var(--color-text-secondary); margin-top:3px; line-height:1.5; }
    .notif-big-time { font-size:11px; color:var(--color-text-muted); margin-top:5px; }
    .notif-meta { display:flex; align-items:center; gap:10px; flex-shrink:0; }
    .type-badge { font-size:10px; font-weight:500; font-family:var(--font-mono); padding:2px 7px; border-radius:4px; white-space:nowrap; }
    .type-badge.out { background:#fdecea; color:#c0392b; }
    .type-badge.battery { background:#fef3e2; color:#b86000; }
    .type-badge.phone { background:#f0e8ff; color:#6d28d9; }
    .type-badge.ok { background:#e8f8f3; color:#1a9070; }
  `]
})
export class NotificationsComponent {}
