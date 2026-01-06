import { Component } from '@angular/core';
import { Card } from "../../../shared/components/card/card";
import { CardHeader } from "../../../shared/components/card/card-header";
import { CardTitle } from "../../../shared/components/card/card-title";
import { CardDescription } from "../../../shared/components/card/card-description";
import { CardContent } from "../../../shared/components/card/card-content";
import { Input } from "../../../shared/components/input/input";

@Component({
  selector: 'app-login',
  imports: [Card, CardHeader, CardTitle, CardDescription, CardContent, Input],
  templateUrl: './login.html',
})
export class Login {

}
