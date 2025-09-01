import { Component } from '@angular/core';
@Component({
  selector: 'app-calculadora',
  templateUrl: './calculadora.html',
  styleUrls: ['./calculadora.scss']
})
export class CalculadoraComponent {
  currentOperand: string = '';
  previousOperand: string = '';
  operation: string | undefined;
  overwrite: boolean = false;
  appendNumber(number: string): void {
    if (this.overwrite) {
      this.currentOperand = number;
      this.overwrite = false;
      return;
    }
    if (number === '.' && this.currentOperand.includes('.')) return;
    this.currentOperand = this.currentOperand === '0' ? number : this.
      currentOperand + number;
  }
  chooseOperation(operation: string): void {
    if (this.currentOperand === '' && this.previousOperand === '') return;

    if (this.previousOperand === '') {
      this.previousOperand = this.currentOperand;
      this.currentOperand = '';
    } else if (this.currentOperand !== '') {
      this.compute();
    }

    this.operation = operation;
  }
  compute(): void {
    let computation: number;
    const prev = parseFloat(this.previousOperand);
    const current = parseFloat(this.currentOperand);

    if (isNaN(prev) || isNaN(current)) return;

    switch (this.operation) {
      case '+':
        computation = prev + current;
        break;
      case '-':
        computation = prev - current;
        break;
      case '*':
        computation = prev * current;
        break;
      case '/':
        computation = prev / current;
        break;
      default:
        return;
    }

    this.currentOperand = computation.toString();
    this.operation = undefined;
    this.previousOperand = '';
    this.overwrite = true;
  }
  clear(): void {
    this.currentOperand = '';
    this.previousOperand = '';
    this.operation = undefined;
  }
  delete(): void {
    if (this.overwrite) {
      this.currentOperand = '';
      this.overwrite = false;
      return;
    }

    this.currentOperand = this.currentOperand.slice(0, -1);
    if (this.currentOperand === '') this.currentOperand = '0';
  }
}