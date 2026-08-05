import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface Experience {
  company: string;
  designation: string;
  duration: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {

  experiences: Experience[] = [

    {
      company: '86400 (An Initiative by Mobileware Technologies)',
      designation: 'Software Engineer',
      duration: 'Jan 2024 - Present',
      location: 'Mumbai, Maharashtra',

      description:
      'Working as a Frontend Developer on enterprise Banking & FinTech applications. Contributing to the development of secure merchant solutions, scalable web applications, and modern digital banking platforms.',

      responsibilities: [

        'Developed enterprise Merchant Portal for banking clients.',

        'Implemented Merchant Onboarding, MDR, Inventory, Mandate and Reports modules.',

        'Designed responsive user interfaces using Angular, Bootstrap and Angular Material.',

        'Integrated REST APIs and optimized frontend performance.',

        'Collaborated with backend developers, QA teams and business analysts.',

        'Resolved production issues and delivered new features following Agile methodology.'

      ],

      technologies: [

        'Angular',
        'TypeScript',
        'JavaScript',
        'Bootstrap',
        'Angular Material',
        'RxJS',
        'REST API',
        'SCSS',
        'Git'

      ]

    },

    {
      company: 'Learnalytics Tech Academy',
      designation: 'Frontend Developer Intern',
      duration: 'Nov 2021 - May 2022',
      location: 'Remote',

      description:
      'Worked on frontend web applications while learning modern JavaScript frameworks and responsive UI development.',

      responsibilities: [

        'Built responsive websites using HTML, CSS and JavaScript.',

        'Created reusable UI components.',

        'Worked with Bootstrap for responsive layouts.',

        'Used Git for version control.'

      ],

      technologies: [

        'HTML',

        'CSS',

        'JavaScript',

        'Bootstrap',

        'Git'

      ]

    }

  ];

}