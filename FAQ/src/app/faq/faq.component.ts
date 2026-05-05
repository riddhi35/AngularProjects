import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { faqAnimation } from './faq.animation';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss',
  animations: [faqAnimation]
})
export class FaqComponent {
  faqs = [
    {
      question: 'What is Angular?',
      answer: 'Angular is a platform for building mobile and desktop web applications.',
      open: true
    },
    {
      question: 'What is a component in Angular?',
      answer: 'A component controls a patch of the screen called a view. Components are the main building block of Angular applications.',
      open: false
    },
    {
      question: 'What are Angular directives?',
      answer: 'Directives are instructions in the DOM. Angular directives allow you to attach behavior to elements in the DOM.',
      open: false
    }
  ];

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }
}