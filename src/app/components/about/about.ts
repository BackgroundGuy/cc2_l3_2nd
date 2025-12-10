import { Component, OnInit } from '@angular/core';
import { FooterConfigService } from '../../services/config-footer';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About implements OnInit {
  footerContent!: string;

  constructor(private footerConfig: FooterConfigService) { }

  ngOnInit(): void {
    this.footerConfig.setFooterContent;
    this.footerContent = this.footerConfig.getFooterContent();
  }
}