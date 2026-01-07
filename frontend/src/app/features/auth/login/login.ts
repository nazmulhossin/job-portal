import { Component } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-login',
  imports: [HlmCardImports, HlmLabelImports, HlmInputImports, HlmButtonImports, RouterLink],
  templateUrl: './login.html',
})
export class Login {

}
