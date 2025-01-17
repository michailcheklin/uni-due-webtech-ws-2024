import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { TutorialBin2decComponent } from '../pages/tutorials/tutorial.bin2dec/tutorial.bin2dec.component';
import { TutorialBin2hexComponent } from '../pages/tutorials/tutorial.bin2hex/tutorial.bin2hex.component';
import { TutorialDec2binComponent } from '../pages/tutorials/tutorial.dec2bin/tutorial.dec2bin.component';
import { TutorialDec2hexComponent } from '../pages/tutorials/tutorial.dec2hex/tutorial.dec2hex.component';
import { TutorialHex2binComponent } from '../pages/tutorials/tutorial.hex2bin/tutorial.hex2bin.component';
import { TutorialHex2decComponent } from '../pages/tutorials/tutorial.hex2dec/tutorial.hex2dec.component';
import { HomepageComponent } from '../pages/homepage/homepage.component';
import { ErrorNotfoundComponent } from '../pages/errors/error.notfound/error.notfound.component';
import { TasksComponent } from '../pages/tasks/tasks.component';
// Add this route:


export const routes: Routes = [
	{ path: '', component: HomepageComponent },
	{ path: 'bin-to-dec/tutorial', component: TutorialBin2decComponent },
	{ path: 'bin-to-hex/tutorial', component: TutorialBin2hexComponent },
	{ path: 'dec-to-bin/tutorial', component: TutorialDec2binComponent },
	{ path: 'dec-to-hex/tutorial', component: TutorialDec2hexComponent },
	{ path: 'hex-to-bin/tutorial', component: TutorialHex2binComponent },
	{ path: 'hex-to-dec/tutorial', component: TutorialHex2decComponent },
	{ path: 'tasks/bin2dec', component: TasksComponent },
	{ path: 'tasks/:type', component: TasksComponent },
	{ path: '**', component: ErrorNotfoundComponent },
];
