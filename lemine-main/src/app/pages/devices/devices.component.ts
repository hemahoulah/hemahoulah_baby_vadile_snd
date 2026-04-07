import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TopbarComponent } from '../../components/topbar/topbar.component';

@Component({
  selector: 'app-devices',
  standalone: true,
  imports: [CommonModule, TopbarComponent],
  templateUrl: './devices.component.html',
  styles: [`
    .device-grid { display:grid; grid-template-columns:repeat(3, 1fr); gap:16px; padding:24px; }
    .device-card { border:1px solid var(--color-border); border-radius:var(--radius-lg); padding:20px; transition:box-shadow 0.15s, transform 0.15s; cursor:pointer; position:relative; }
    .device-card:hover { box-shadow:var(--shadow-md); transform:translateY(-1px); }
    .device-card.danger { border-color:#f5b8b7; background:#fffafa; }
    .device-card.warning { border-color:#f5d9a8; background:#fffdf7; }
    .device-card-header { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:14px; }
    .device-card-icon { width:46px; height:46px; border-radius:var(--radius-lg); display:flex; align-items:center; justify-content:center; }
    .device-card-icon.ok { background:var(--color-teal-bg); color:var(--color-accent); }
    .device-card-icon.warn { background:var(--color-amber-bg); color:var(--color-accent-amber); }
    .device-card-icon.err { background:var(--color-red-bg); color:var(--color-accent-red); }
    .device-card-status { font-size:10.5px; font-weight:500; padding:3px 10px; border-radius:99px; }
    .device-card-status.online { background:var(--color-teal-bg); color:#1a9070; }
    .device-card-status.warning { background:var(--color-amber-bg); color:#b86000; }
    .device-card-status.danger { background:var(--color-red-bg); color:#c0392b; }
    .device-card-status.offline { background:var(--color-bg); color:var(--color-text-muted); }
    .device-card-name { font-size:14.5px; font-weight:600; color:var(--color-text-primary); margin-bottom:3px; }
    .device-card-model { font-size:11.5px; color:var(--color-text-muted); margin-bottom:14px; }
    .device-stats { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
    .device-stat { background:var(--color-bg); border-radius:var(--radius-md); padding:8px 10px; }
    .device-stat-label { font-size:10px; color:var(--color-text-muted); text-transform:uppercase; letter-spacing:0.06em; margin-bottom:3px; }
    .device-stat-value { font-size:13px; font-weight:500; color:var(--color-text-primary); }
    .device-stat-value.ok { color:#1a9070; }
    .device-stat-value.warn { color:#b86000; }
    .device-stat-value.err { color:#c0392b; }
    .battery-bar { height:5px; border-radius:3px; background:var(--color-border); margin-top:6px; overflow:hidden; }
    .battery-fill { height:100%; border-radius:3px; transition:width 0.3s; }
    .battery-fill.high { background:#22c49a; }
    .battery-fill.mid { background:#f9a93a; }
    .battery-fill.low { background:#ef5350; }
    .device-card-footer { display:flex; gap:8px; margin-top:14px; }
    .btn-sm { padding:6px 12px; border-radius:var(--radius-md); border:1px solid var(--color-border); background:var(--color-surface); font-size:12px; font-family:var(--font); cursor:pointer; color:var(--color-text-secondary); font-weight:500; transition:all 0.15s; }
    .btn-sm:hover { background:var(--color-bg); color:var(--color-text-primary); }
    .btn-sm.primary { background:var(--color-text-primary); color:white; border-color:var(--color-text-primary); }
    .btn-sm.primary:hover { opacity:0.85; }
    .conn-rate { font-size:11px; font-family:var(--font-mono); }
    .topbar-right button { padding:8px 16px;border-radius:var(--radius-md);border:1px solid var(--color-border);background:var(--color-text-primary);color:white;font-size:13px;font-family:var(--font);cursor:pointer;font-weight:500; }
  `]
})
export class DevicesComponent {}
