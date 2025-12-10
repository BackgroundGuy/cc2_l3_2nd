import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class FooterConfigService {
    private content: string = '2025 test. réservé ou jsp.';

    getFooterContent(): string {
        return this.content;
    }

    setFooterContent(newContent: string) {
        this.content = newContent;
    }
}
