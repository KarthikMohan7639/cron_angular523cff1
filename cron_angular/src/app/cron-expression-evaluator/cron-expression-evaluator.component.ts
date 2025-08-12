import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cron-expression-evaluator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cron-expression-evaluator.component.html',
  styleUrls: ['./cron-expression-evaluator.component.css']
})
export class CronExpressionEvaluatorComponent {
  cronExpression: string = '';
  cronFields = { seconds: '*', minutes: '*', hours: '*', days: '*', month: '*', dayOfWeek: '*' };
  activeFields = { seconds: false, minutes: false, hours: false, days: false, month: false, dayOfWeek: false };

  onCronChange(value: string | Event) {
    if (typeof value === 'string') {
      this.cronExpression = value;
      this.parseCronExpression(value);
    }
  }

  parseCronExpression(expression: string) {
    // Reset all fields to default
    this.resetFields();
    
    if (!expression || expression.trim() === '') {
      return;
    }

    // Trim extra spaces and split by whitespace
    const parts = expression.trim().split(/\s+/);
    
    // Check if we have exactly 6 parts for a complete cron expression
    if (parts.length !== 6) {
      return;
    }

    // Parse each field
    this.parseField(parts[0], 'seconds');
    this.parseField(parts[1], 'minutes');
    this.parseField(parts[2], 'hours');
    this.parseField(parts[3], 'days');
    this.parseField(parts[4], 'month');
    this.parseField(parts[5], 'dayOfWeek');
  }

  private parseField(value: string, field: keyof typeof this.cronFields) {
    const trimmedValue = value.trim();
    
    if (trimmedValue === '*' || trimmedValue === '?') {
      this.cronFields[field] = '*';
      this.activeFields[field] = false;
    } else {
      this.cronFields[field] = trimmedValue;
      this.activeFields[field] = true;
    }
  }

  private resetFields() {
    this.cronFields = { seconds: '*', minutes: '*', hours: '*', days: '*', month: '*', dayOfWeek: '*' };
    this.activeFields = { seconds: false, minutes: false, hours: false, days: false, month: false, dayOfWeek: false };
  }
}