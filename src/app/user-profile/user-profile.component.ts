import { Component, Input, OnInit } from '@angular/core';
import { User } from '@auth0/auth0-angular';
import { Observable } from 'rxjs';
import { IonAvatar } from '@ionic/angular/standalone';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss'],
  imports: [IonAvatar, AsyncPipe]
})
export class UserProfileComponent  implements OnInit {
  @Input() user$?: Observable<User | null | undefined>;

  constructor() { }

  ngOnInit() {}

}
