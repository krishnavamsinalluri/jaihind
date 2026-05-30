import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  values = [
    { icon: 'fas fa-gem', title: 'Premium Quality', desc: 'We maintain the highest standards in infrastructure and service delivery.' },
    { icon: 'fas fa-leaf', title: 'Sustainability', desc: 'Eco-friendly practices integrated into our building operations.' },
    { icon: 'fas fa-users', title: 'Community', desc: 'Fostering a collaborative environment for businesses to thrive.' },
    { icon: 'fas fa-rocket', title: 'Innovation', desc: 'Continuously upgrading facilities to meet evolving business needs.' },
  ];

  milestones = [
    { year: '2018', title: 'Founded', desc: 'Jaihind Enclave established in Madhapur.' },
    { year: '2019', title: 'Expansion', desc: 'Added conference rooms and café facilities.' },
    { year: '2021', title: 'Upgrade', desc: 'Complete renovation with premium interiors.' },
    { year: '2024', title: 'Today', desc: '500+ businesses served and growing.' },
  ];
}
