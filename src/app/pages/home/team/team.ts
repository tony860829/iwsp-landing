import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

interface Member {
  image: string;
  name: string;
  role: string;
}

@Component({
  selector: 'app-team',
  imports: [TranslocoPipe],
  templateUrl: './team.html',
  styleUrl: './team.scss',
})
export class Team {
  // Team photos in /public/images/ (circular, transparent corners)
  protected readonly members: Member[] = [
    { image: 'images/team-claudia.webp', name: 'Claudia', role: 'home.team.roleClaudia' },
    { image: 'images/team-david.webp', name: 'David', role: 'home.team.roleDavid' },
    { image: 'images/team-luis-miguel.webp', name: 'Luis Miguel', role: 'home.team.roleLuisMiguel' },
    { image: 'images/team-salvador.webp', name: 'Salvador', role: 'home.team.roleSalvador' },
  ];
}
