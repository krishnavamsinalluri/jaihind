import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  activeSlide = 0;

  slides = [
    { label: 'Building Exterior', bg: 'linear-gradient(135deg,#0d1b2a 0%,#1a3c6e 100%)', icon: 'fas fa-building' },
    { label: 'Conference Room', bg: 'linear-gradient(135deg,#1a3c6e 0%,#2a5298 100%)', icon: 'fas fa-chalkboard-teacher' },
    { label: 'Office Space', bg: 'linear-gradient(135deg,#0d2137 0%,#1a3c6e 100%)', icon: 'fas fa-briefcase' },
    { label: 'Café Area', bg: 'linear-gradient(135deg,#2c1810 0%,#8b4513 100%)', icon: 'fas fa-coffee' },
  ];

  facilities = [
    { icon: 'fas fa-chalkboard-teacher', title: 'Conference Rooms', desc: 'Fully equipped meeting rooms with AV systems, whiteboards, and high-speed internet for up to 20 people.', badge: 'Available' },
    { icon: 'fas fa-briefcase', title: 'Office Spaces', desc: 'Private cabins and open-plan desks in a professional environment designed for productivity.', badge: 'Flexible' },
    { icon: 'fas fa-coffee', title: 'Café & Lounge', desc: 'A vibrant café serving premium beverages and snacks — perfect for informal meetings and breaks.', badge: 'Open Daily' },
    { icon: 'fas fa-wifi', title: 'High-Speed Internet', desc: 'Dedicated fiber-optic internet with redundant connections ensuring zero downtime.', badge: '1 Gbps' },
  ];

  features = [
    { icon: 'fas fa-map-marker-alt', title: 'Prime Location', desc: 'Heart of Madhapur IT corridor' },
    { icon: 'fas fa-shield-alt', title: '24/7 Security', desc: 'CCTV and professional security' },
    { icon: 'fas fa-car', title: 'Ample Parking', desc: 'Dedicated parking for tenants' },
    { icon: 'fas fa-bolt', title: 'Power Backup', desc: 'Uninterrupted power supply' },
    { icon: 'fas fa-snowflake', title: 'Central AC', desc: 'Climate-controlled environment' },
    { icon: 'fas fa-concierge-bell', title: 'Reception', desc: 'Professional front desk support' },
  ];

  whyUs = [
    { icon: 'fas fa-star', title: 'Premium Infrastructure', desc: 'World-class facilities built to international standards.' },
    { icon: 'fas fa-expand-arrows-alt', title: 'Flexible Workspaces', desc: 'Scale up or down based on your business needs.' },
    { icon: 'fas fa-handshake', title: 'Easy Booking', desc: 'Simple online booking with instant confirmation.' },
    { icon: 'fas fa-users', title: 'Vibrant Community', desc: 'Network with like-minded professionals every day.' },
  ];

  goToSlide(i: number) { this.activeSlide = i; }
  prevSlide() { this.activeSlide = (this.activeSlide - 1 + this.slides.length) % this.slides.length; }
  nextSlide() { this.activeSlide = (this.activeSlide + 1) % this.slides.length; }
}
