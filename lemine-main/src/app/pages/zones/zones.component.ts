import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TopbarComponent } from '../../components/topbar/topbar.component';

@Component({
  selector: 'app-zones',
  standalone: true,
  imports: [CommonModule, TopbarComponent],
  templateUrl: './zones.component.html',
  styles: [`
    .zones-layout { display:grid; grid-template-columns:340px 1fr; gap:0; min-height:calc(100vh - 64px); }
    .zones-sidebar { border-right:1px solid var(--color-border); display:flex; flex-direction:column; }
    .zones-sidebar-header { padding:16px 18px; border-bottom:1px solid var(--color-border); display:flex; justify-content:space-between; align-items:center; }
    .zones-sidebar-title { font-size:13px; font-weight:600; color:var(--color-text-primary); }
    .zone-list-item { padding:14px 18px; border-bottom:1px solid var(--color-border); cursor:pointer; transition:background 0.1s; }
    .zone-list-item:hover { background:var(--color-bg); }
    .zone-list-item.active { background:#f5fdf9; border-left:3px solid var(--color-accent); }
    .zone-item-header { display:flex; align-items:center; gap:10px; margin-bottom:8px; }
    .zone-emoji { font-size:20px; }
    .zone-item-name { font-size:14px; font-weight:600; color:var(--color-text-primary); flex:1; }
    .zone-item-toggle { position:relative; width:36px; height:20px; }
    .zone-item-toggle input { opacity:0; width:0; height:0; }
    .toggle-slider { position:absolute; inset:0; border-radius:20px; background:var(--color-border-strong); cursor:pointer; transition:background 0.2s; }
    .toggle-slider::before { content:''; position:absolute; left:3px; top:3px; width:14px; height:14px; border-radius:50%; background:white; transition:transform 0.2s; }
    input:checked + .toggle-slider { background:var(--color-accent); }
    input:checked + .toggle-slider::before { transform:translateX(16px); }
    .zone-item-coords { font-size:11px; font-family:var(--font-mono); color:var(--color-text-muted); margin-bottom:6px; }
    .zone-item-meta { display:flex; gap:8px; align-items:center; }
    .zone-radius-tag { font-size:10.5px; background:var(--color-bg); border:1px solid var(--color-border); border-radius:4px; padding:2px 7px; color:var(--color-text-secondary); }
    .zone-members-count { font-size:11px; color:var(--color-text-muted); }
    .zone-add-btn { margin:12px 18px; padding:10px; border-radius:var(--radius-md); border:1.5px dashed var(--color-border-strong); background:transparent; font-family:var(--font); font-size:13px; color:var(--color-text-muted); cursor:pointer; width:calc(100% - 36px); text-align:center; transition:all 0.15s; }
    .zone-add-btn:hover { border-color:var(--color-accent); color:var(--color-accent); background:var(--color-teal-bg); }

    .zone-detail { padding:24px; display:flex; flex-direction:column; gap:20px; overflow-y:auto; }
    .zone-detail-header { display:flex; align-items:flex-start; justify-content:space-between; }
    .zone-detail-title { font-size:22px; font-weight:600; display:flex; align-items:center; gap:10px; }
    .zone-detail-actions { display:flex; gap:8px; }
    .btn-detail { padding:8px 16px; border-radius:var(--radius-md); border:1px solid var(--color-border); background:var(--color-surface); font-size:12.5px; font-family:var(--font); cursor:pointer; color:var(--color-text-secondary); font-weight:500; }
    .btn-detail:hover { background:var(--color-bg); color:var(--color-text-primary); }
    .btn-detail.primary { background:var(--color-text-primary); color:white; border-color:var(--color-text-primary); }

    .zone-map-preview { border-radius:var(--radius-lg); overflow:hidden; border:1px solid var(--color-border); }
    .zone-config-grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
    .config-field { display:flex; flex-direction:column; gap:5px; }
    .config-label { font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:0.07em; color:var(--color-text-muted); }
    .config-input { padding:9px 12px; border-radius:var(--radius-md); border:1px solid var(--color-border); font-family:var(--font); font-size:13.5px; color:var(--color-text-primary); background:var(--color-surface); transition:border-color 0.15s; outline:none; }
    .config-input:focus { border-color:var(--color-accent); }
    .config-input:read-only { background:var(--color-bg); color:var(--color-text-secondary); }

    .members-in-zone { display:flex; gap:8px; flex-wrap:wrap; }
    .member-zone-card { display:flex; align-items:center; gap:8px; background:var(--color-bg); border:1px solid var(--color-border); border-radius:var(--radius-md); padding:8px 12px; }
    .member-zone-avatar { width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:700; }

    .alert-rules { display:flex; flex-direction:column; gap:8px; }
    .alert-rule { display:flex; align-items:center; justify-content:space-between; padding:10px 14px; background:var(--color-bg); border-radius:var(--radius-md); border:1px solid var(--color-border); }
    .alert-rule-label { font-size:13px; color:var(--color-text-primary); }
    .alert-rule-label span { font-size:11.5px; color:var(--color-text-muted); display:block; margin-top:1px; }
    .section-title { font-size:13px; font-weight:600; color:var(--color-text-primary); margin-bottom:2px; }
  `]
})
export class ZonesComponent {}
