import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TopbarComponent } from '../../components/topbar/topbar.component';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, TopbarComponent],
  templateUrl: './users.component.html',
  styles: [`
    .users-table-wrap { padding:0; }
    .users-table { width:100%; border-collapse:collapse; }
    .users-table th { text-align:left; padding:12px 20px; font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:0.07em; color:var(--color-text-muted); border-bottom:1px solid var(--color-border); background:var(--color-bg); }
    .users-table td { padding:14px 20px; border-bottom:1px solid var(--color-border); font-size:13.5px; color:var(--color-text-primary); vertical-align:middle; }
    .users-table tr:last-child td { border-bottom:none; }
    .users-table tr:hover td { background:#fafaf8; }
    .user-cell { display:flex; align-items:center; gap:12px; }
    .user-big-avatar { width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:13px; font-weight:600; flex-shrink:0; }
    .user-cell-name { font-weight:500; }
    .user-cell-email { font-size:11.5px; color:var(--color-text-muted); margin-top:1px; }
    .role-pill { display:inline-flex; align-items:center; gap:5px; font-size:11.5px; font-weight:500; padding:3px 10px; border-radius:99px; }
    .role-pill.admin { background:#f3e8ff; color:#6d28d9; }
    .role-pill.parent { background:var(--color-teal-bg); color:#1a9070; }
    .role-pill.child { background:var(--color-blue-bg); color:#1a56d6; }
    .action-btns { display:flex; gap:6px; }
    .btn-xs { padding:5px 10px; border-radius:var(--radius-sm); border:1px solid var(--color-border); background:var(--color-surface); font-size:11.5px; font-family:var(--font); cursor:pointer; color:var(--color-text-secondary); font-weight:500; transition:all 0.15s; }
    .btn-xs:hover { background:var(--color-bg); color:var(--color-text-primary); }
    .btn-xs.danger:hover { background:#fdecea; color:#c0392b; border-color:#f5b8b7; }
    .last-seen { font-size:12px; color:var(--color-text-muted); font-family:var(--font-mono); }
    .online-indicator { display:inline-flex; align-items:center; gap:6px; font-size:12.5px; }
    .online-indicator .dot { width:7px; height:7px; border-radius:50%; }
    .dot.green { background:#22c49a; }
    .dot.red { background:#ef5350; }
    .dot.gray { background:#ccc; }
    .user-devices { display:flex; gap:4px; flex-wrap:wrap; }
    .dev-tag { font-size:10.5px; background:var(--color-bg); border:1px solid var(--color-border); border-radius:4px; padding:2px 7px; color:var(--color-text-secondary); font-family:var(--font-mono); }
    .topbar-right button { padding:8px 16px;border-radius:var(--radius-md);border:1px solid var(--color-border);background:var(--color-text-primary);color:white;font-size:13px;font-family:var(--font);cursor:pointer;font-weight:500; }
  `]
})
export class UsersComponent {}
