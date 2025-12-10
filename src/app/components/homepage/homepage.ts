import { Component, OnInit } from '@angular/core';
import { FooterConfigService } from '../../services/config-footer';

@Component({
  selector: 'app-homepage',
  imports: [],
  templateUrl: './homepage.html',
  styleUrl: './homepage.scss',
})
export class Homepage implements OnInit {
  footerContent!: string;

  constructor(private footerConfig: FooterConfigService) { }

  ngOnInit(): void {
    this.footerConfig.setFooterContent;
    this.footerContent = this.footerConfig.getFooterContent();
  }
}
