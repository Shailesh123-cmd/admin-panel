import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  protected readonly navItems: NavItem[] = [
    { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
    { label: 'Courses', route: '/courses', icon: 'courses' },
    { label: 'Upload Videos', route: '/videos', icon: 'videos' },
    { label: 'Manage Students', route: '/students', icon: 'students' },
    { label: 'Trainers', route: '/trainers', icon: 'trainers' },
    { label: 'Certificates', route: '/certificates', icon: 'certificates' },
    { label: 'Reports', route: '/reports', icon: 'reports' },
    { label: 'Settings', route: '/settings', icon: 'settings' },
  ];
}
