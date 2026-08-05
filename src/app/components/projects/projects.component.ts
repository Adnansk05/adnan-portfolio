import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {

  projects = [
  {
    title: 'Merchant Portal',
    image: 'https://placehold.co/800x500/0B132B/FFFFFF?text=Merchant+Portal',
    description:
      'Enterprise banking platform for merchant onboarding, inventory management, reports, mandates, and MDR management.',
    technologies: ['Angular', 'Bootstrap', 'REST API', 'SCSS'],
    github: '#',
    demo: 'https://www.86400.in/TransXT#/landing/home'
  },

  {
    title: 'Weather App',
    image: 'https://placehold.co/800x500/1E88E5/FFFFFF?text=Weather+Application',
    description:
      'Responsive weather forecasting application with live weather updates using REST APIs.',
    technologies: ['Angular', 'REST API', 'Bootstrap'],
    github: '#',
    demo: 'https://wheatherbyrnp.netlify.app/'
  },

  {
    title: 'Upcoming Project',
    image: 'https://placehold.co/800x500/6C63FF/FFFFFF?text=Coming+Soon',
    description:
      'A new enterprise application is currently under development and will be added soon.',
    technologies: ['Angular', 'TypeScript', 'REST API'],
    github: '#',
    demo: '#'
  }
];

}