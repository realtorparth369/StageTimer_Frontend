import { Component, OnInit, ElementRef, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-simple-timer',
  templateUrl: './simple-timer.component.html',
  styleUrls: ['./simple-timer.component.css']
})
export class SimpleTimerComponent implements OnInit {

  hours: number = 0;
  minute: number = 0;
  second: number = 0;


  timerDuration: number; // Default duration in seconds (5 minutes)
  // timerDuration: number = 300; // Default duration in seconds (5 minutes)
  remainingTime: number = 0;
  initialRemainingTime: number = 0; // Store the initial remaining time for resuming
  timerInterval: any;
  color: string = 'green'; 
  timerRunning: boolean = false; // Flag to track if timer is running
  isBlinking: boolean = false;
  isBlinkingMessage: boolean = false;

  checkboxValueBold: boolean = false;
  checkboxValueUpperCase: boolean = false;


  public customMessage;
  public customMessageColor;
  public customMessageBold;
  public customMessageUppercase;

  showMessage: boolean = false;
  messageBoxes: any[] = [];
  addMessageBox() {
    this.messageBoxes.push({
      message: '',
      textColor: 'white',
      isBold: false,
      isUppercase: false
    });
  }

  removeMessageBox(index: number) {
    this.messageBoxes.splice(index, 1);
    if (this.messageBoxes.length == 0) {
      this.showMessage = false;
    } if (!this.messageBoxes[index]) {
      this.showMessage = false;
    } else {
      this.showMessage = true;
    }
  }

  getStyle(messageBox: any) {
    let style = {
      'color': messageBox.textColor,
      'font-weight': messageBox.isBold ? 'bold' : 'normal',
      'text-transform': messageBox.isUppercase ? 'uppercase' : 'none'
    };
    return style;
  }

  show(index: number) {
    console.log(this.messageBoxes[index])
    if (this.messageBoxes[index].message) {
      this.customMessage = this.messageBoxes[index].message;
    }
    if (this.messageBoxes[index].isBold === true) {
      this.customMessageBold = 'bold';
    }
    if (this.messageBoxes[index].isBold === false) {
      this.customMessageBold = 'normal';
    }
    if (this.messageBoxes[index].isUppercase === true) {
      this.customMessageUppercase = 'uppercase';
    }
    if (this.messageBoxes[index].isUppercase === false) {
      this.customMessageUppercase = 'none';
    }
    this.customMessageColor = this.messageBoxes[index].textColor;
    if (this.messageBoxes == null) {
      this.showMessage = false;
    } else {
      this.showMessage = true;
    }
  }


  // onChangeBold(e, index:number){
  //   if(this.checkboxValueBold){
  //     this.customMessageBold = 'bold';
  //     this.messageBoxes[index].isBold === true
  //   }else{
  //     this.customMessageBold = 'normal';
  //     this.messageBoxes[index].isBold === false
  //   }
  // }

  // onChangeUppercase(e, index:number){
  //   if(this.checkboxValueUpperCase){
  //     this.customMessageUppercase = 'uppercase';
  //     this.messageBoxes[index].isUppercase === true
  //   }else{
  //     this.customMessageUppercase = 'none';
  //     this.messageBoxes[index].isUppercase === false
  //   }
  // }

  constructor(private elRef: ElementRef, private renderer: Renderer2) { }

  ngOnInit(): void {
    this.resetTimer();
  }

  startTimer() {
    this.timerDuration = this.hours * 60 * 60 + this.minute * 60 + this.second;
    if (!this.timerRunning) {
      if (this.remainingTime === 0) {
        this.remainingTime = this.timerDuration;
      }
      this.timerInterval = setInterval(() => {
        if (!this.timerRunning) return;
        this.remainingTime--;
        if (this.remainingTime <= 10) {
          this.isBlinking = true;
        } else {
          this.isBlinking = false;
        }
        if (this.remainingTime <= 30) {
          this.color = 'red';

        } else if (this.remainingTime <= 60) {
          this.color = 'orange'; 
        }
      }, 1000); 
      this.timerRunning = true;
    }
  }

  pauseTimer() {
    if (this.timerRunning) {
      clearInterval(this.timerInterval);
      this.timerRunning = false;
      this.initialRemainingTime = this.remainingTime;
    }
  }

  resumeTimer() {
    if (!this.timerRunning && this.initialRemainingTime !== 0) {
      this.remainingTime = this.initialRemainingTime;
      this.startTimer();
    }
  }

  resetTimer() {
    clearInterval(this.timerInterval);
    this.remainingTime = 0;
    this.initialRemainingTime = 0;
    this.color = 'green';
    this.timerRunning = false;
    this.isBlinking = false;
  }

  formatTime(seconds: number): string {
    if (seconds >= 0) {
      const hours: number = Math.floor(seconds / 3600);
      const minutes: number = Math.floor((seconds % 3600) / 60);
      const secs: number = seconds % 60;
      return `${this.padNumber(hours)}:${this.padNumber(minutes)}:${this.padNumber(secs)}`;
    }
    if (seconds < 0) {
      const isNegative = seconds < 0;
      seconds = Math.abs(seconds);
      const hours: number = Math.floor(seconds / 3600);
      const mins: number = Math.floor((seconds % 3600) / 60);
      const secs: number = seconds % 60;
      const formattedHours = hours < 10 ? `0${hours}` : hours;
      const formattedMins = mins < 10 ? `0${mins}` : mins;
      const formattedSecs = secs < 10 ? `0${secs}` : secs;
      return isNegative ? `-${formattedHours}:${formattedMins}:${formattedSecs}` : `${formattedHours}:${formattedMins}:${formattedSecs}`;
    }
  }

  padNumber(num: number): string {
    return num < 10 ? '0' + num : '' + num;
  }

  startBlinkFor5Seconds() {
    this.isBlinking = true;
    setTimeout(() => {
      this.isBlinking = false;
    }, 5000);
  }

  flashonMessage(){
    this.isBlinkingMessage = true;
    setTimeout(() => {
      this.isBlinkingMessage = false;
    }, 3000);
  }

  unflashTimer() {
    this.isBlinking = false;
  }

  public blackoutshow;
  public blackoutbuttonshow: boolean = false;

  blackout(){
    this.blackoutshow = 'none';
    this.blackoutbuttonshow = true;
  }
  unblackout(){
    this.blackoutshow = 'block';
    this.blackoutbuttonshow = false;
  }



}
