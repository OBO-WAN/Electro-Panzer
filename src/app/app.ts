import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header';
import { HeroComponent } from './components/hero/hero';
import { ServicesComponent } from './components/services/services';
import { BenefitsComponent } from './components/benefits/benefits';
import { MascotComponent } from './components/mascot/mascot';
import { ContactComponent } from './components/contact/contact';
import { FooterComponent } from './components/footer/footer';
import { WhatsappButtonComponent } from './components/whatsapp-button/whatsapp-button';

@Component({ selector: 'app-root', imports: [HeaderComponent, HeroComponent, ServicesComponent, BenefitsComponent, MascotComponent, ContactComponent, FooterComponent, WhatsappButtonComponent], templateUrl: './app.html', styleUrl: './app.scss' })
export class App {}
