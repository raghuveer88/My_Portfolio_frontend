import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { NavComponent } from './layout/nav.component';
import { HeroComponent } from './sections/hero/hero.component';
import { HeroMobileComponent } from './sections/hero-mobile/hero-mobile.component';
import { AboutComponent } from './sections/about/about.component';
import { ExperienceComponent } from './sections/experience/experience.component';
import { ProjectsComponent } from './sections/projects/projects.component';
import { SkillsComponent } from './sections/skills/skills.component';
import { ResultsComponent } from './sections/results/results.component';
import { AskComponent } from './sections/ask/ask.component';
import { ContactComponent } from './sections/contact/contact.component';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    HttpClientModule,
    NavComponent,
    HeroComponent,
    HeroMobileComponent,
    AboutComponent,
    ExperienceComponent,
    ProjectsComponent,
    SkillsComponent,
    ResultsComponent,
    AskComponent,
    ContactComponent,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
