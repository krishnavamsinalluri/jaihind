import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-spaces',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './spaces.component.html',
  styleUrl: './spaces.component.css'
})
export class SpacesComponent {
  conferenceRooms = [
    { name: 'Boardroom Suite', capacity: 20, size: '800 sq ft', amenities: ['4K Display', 'Video Conferencing', 'Whiteboard', 'AC', 'WiFi'], bg: 'linear-gradient(135deg,#1a3c6e,#2a5298)' },
    { name: 'Executive Room', capacity: 10, size: '450 sq ft', amenities: ['HD Projector', 'Whiteboard', 'AC', 'WiFi', 'Coffee Service'], bg: 'linear-gradient(135deg,#0d2137,#1a3c6e)' },
    { name: 'Meeting Pod', capacity: 6, size: '250 sq ft', amenities: ['Smart TV', 'Whiteboard', 'AC', 'WiFi'], bg: 'linear-gradient(135deg,#1a3c6e,#0d4a8a)' },
  ];

  officeSpaces = [
    { name: 'Private Cabin', desks: 4, size: '300 sq ft', features: ['Dedicated Desk', 'Storage', 'AC', 'WiFi', 'Power Backup'], bg: 'linear-gradient(135deg,#0d1b2a,#1a3c6e)'},
    { name: 'Open Workspace', desks: 20, size: '1200 sq ft', features: ['Hot Desks', 'Locker', 'AC', 'WiFi', 'Café Access'], bg: 'linear-gradient(135deg,#1a3c6e,#2a5298)'},
    { name: 'Corner Office', desks: 8, size: '600 sq ft', features: ['Window View', 'Storage', 'AC', 'WiFi', 'Reception'], bg: 'linear-gradient(135deg,#0d2137,#1a3c6e)'},
  ];

  cafeItems = [
    { icon: 'fas fa-coffee', name: 'Premium Coffee', desc: 'Freshly brewed specialty coffees and teas' },
    { icon: 'fas fa-utensils', name: 'Light Meals', desc: 'Sandwiches, salads, and healthy snacks' },
    { icon: 'fas fa-wifi', name: 'Free WiFi', desc: 'High-speed internet throughout the café' },
    { icon: 'fas fa-couch', name: 'Lounge Seating', desc: 'Comfortable seating for informal meetings' },
  ];
}
