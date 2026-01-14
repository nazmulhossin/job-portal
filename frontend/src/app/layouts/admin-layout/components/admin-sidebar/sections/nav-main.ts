import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmSidebarImports } from "@spartan-ng/helm/sidebar";
import { HlmCollapsibleImports } from "@spartan-ng/helm/collapsible";
import { lucideBookOpen, lucideBot, lucideChevronRight, lucideSettings2, lucideSquareTerminal } from "@ng-icons/lucide";

@Component({
  selector: 'admin-nav-main',
  imports: [HlmSidebarImports, NgIcon, HlmCollapsibleImports, RouterLink],
  providers: [provideIcons({ lucideSquareTerminal, lucideBot, lucideBookOpen, lucideSettings2, lucideChevronRight })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <hlm-sidebar-group>
      <div hlmSidebarGroupLabel>Platform</div>
      <ul hlmSidebarMenu>
        @for (item of items(); track $index) {
          <hlm-collapsible [expanded]="item.isActive ?? false" class="group/collapsible">
            <li hlmSidebarMenuItem>
              <button hlmCollapsibleTrigger hlmSidebarMenuButton class="flex w-full items-center justify-between">
                <ng-icon [name]="item.icon" />
                <span>{{ item.title }}</span>
                <ng-icon name="lucideChevronRight" class="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
              </button>

              @if (item.items; as subItems) {
                <hlm-collapsible-content>
                  <ul hlmSidebarMenuSub>
                    @for (subItem of subItems; track $index) {
                      <li hlmSidebarMenuSubItem>
                        <a hlmSidebarMenuSubButton [routerLink]="subItem.url">{{ subItem.title }}</a>
                      </li>
                    }
                  </ul>
                </hlm-collapsible-content>
              }
            </li>
          </hlm-collapsible>
        }
      </ul>
    </hlm-sidebar-group>
  `
})
export class NavMain {
  public readonly items = input.required<
    {
      title: string;
      icon: string;
      isActive?: boolean;
      items?: {
        title: string;
        url: string;
      }[];
    }[]
  >();
}