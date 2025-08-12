import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recurrence-pattern-generator',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './recurrence-pattern-generator.component.html',
  styleUrls: ['./recurrence-pattern-generator.component.css']
})
export class RecurrencePatternGeneratorComponent implements OnInit {
  weekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

  pattern: string = 'daily';
  time: string = '12:00';
  date: string = '1';
  selectedDays: { [key: string]: boolean } = {
    monday: false, tuesday: false, wednesday: false,
    thursday: false, friday: false, saturday: false, sunday: false
  };
  description: string = '';

  ngOnInit() {
    this.generateDescription();
  }

  onPatternChange(value: string) {
    this.pattern = value;
    this.generateDescription();
  }

  onTimeChange(value: string) {
    this.time = value;
    this.generateDescription();
  }

  toggleDay(day: string) {
    this.selectedDays[day] = !this.selectedDays[day];
    this.generateDescription();
  }

  onDateChange(value: string) {
    this.date = value;
    this.generateDescription();
  }

  generateDescription() {
    switch (this.pattern) {
      case 'daily':
        this.description = `Runs every day at ${this.formatTime(this.time)}`;
        break;
      case 'weekly':
        const selectedWeekDays = this.getSelectedDays();
        if (selectedWeekDays.length === 0) {
          this.description = `Runs every week at ${this.formatTime(this.time)}`;
        } else {
          this.description = `Runs every week on ${this.joinWithAnd(selectedWeekDays)} at ${this.formatTime(this.time)}`;
        }
        break;
      case 'monthly':
        this.description = `Runs every month on the ${this.ordinalSuffix(this.date)} at ${this.formatTime(this.time)}`;
        break;
      default:
        this.description = '';
    }
  }

  capitalize(day: string): string {
    return day.charAt(0).toUpperCase() + day.slice(1);
  }

  ordinalSuffix(day: string): string {
    const num = parseInt(day);
    if (num >= 11 && num <= 13) {
      return `${num}th`;
    }
    
    const lastDigit = num % 10;
    switch (lastDigit) {
      case 1: return `${num}st`;
      case 2: return `${num}nd`;
      case 3: return `${num}rd`;
      default: return `${num}th`;
    }
  }

  getDaysKeys() {
    return Object.keys(this.selectedDays);
  }

  private getSelectedDays(): string[] {
    return Object.keys(this.selectedDays)
      .filter(day => this.selectedDays[day])
      .map(day => this.capitalize(day));
  }

  private formatTime(time: string): string {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
  }

  private joinWithAnd(items: string[]): string {
    if (items.length === 1) return items[0];
    if (items.length === 2) return `${items[0]} and ${items[1]}`;
    return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
  }
}