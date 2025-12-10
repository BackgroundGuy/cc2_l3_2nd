import { Component, OnInit } from '@angular/core';

import { FooterConfigService } from '../../services/config-footer';


@Component({
  selector: 'app-default-template-component',
  imports: [],
  templateUrl: './default-template-component.html',
  styleUrl: './default-template-component.scss',
})
export class DefaultTemplateComponen implements OnInit {
    footerContent!: string;

    constructor(private footerConfig: FooterConfigService) { }

    ngOnInit(): void {
        this.footerContent = this.footerConfig.getFooterContent();
    }
}
