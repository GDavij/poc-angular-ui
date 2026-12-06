import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';

export interface TableColumn<T> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
}

/** Accessible data table with caption, sortable headers (`aria-sort`), empty state and horizontal scroll on small screens. */
@Component({
  selector: 'ui-data-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ui-table-wrap" tabindex="0" role="region" [attr.aria-label]="caption()">
      <table class="ui-table">
        <caption>{{ caption() }}</caption>
        <thead>
          <tr>
            @for (column of columns(); track column.key) {
              <th scope="col" [attr.aria-sort]="ariaSort(column.key)">
                @if (column.sortable) {
                  <button type="button" class="ui-table__sort" (click)="toggleSort(column.key)">
                    {{ column.header }}<span aria-hidden="true">{{ sortIndicator(column.key) }}</span>
                  </button>
                } @else {
                  {{ column.header }}
                }
              </th>
            }
          </tr>
        </thead>
        <tbody>
          @for (row of sortedRows(); track $index) {
            <tr>
              @for (column of columns(); track column.key) {
                <td>{{ row[column.key] }}</td>
              }
            </tr>
          } @empty {
            <tr><td class="ui-table__empty" [attr.colspan]="columns().length">{{ emptyMessage() }}</td></tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class UiDataTable<T extends Record<string, unknown>> {
  readonly caption = input.required<string>();
  readonly columns = input.required<readonly TableColumn<T>[]>();
  readonly rows = input.required<readonly T[]>();
  readonly emptyMessage = input('No records to display.');

  private readonly sort = signal<{ key: string; direction: 'ascending' | 'descending' } | null>(null);

  protected readonly sortedRows = computed(() => {
    const sort = this.sort();
    const rows = [...this.rows()];
    if (!sort) {
      return rows;
    }
    const factor = sort.direction === 'ascending' ? 1 : -1;
    return rows.sort((a, b) => String(a[sort.key]).localeCompare(String(b[sort.key]), undefined, { numeric: true }) * factor);
  });

  protected ariaSort(key: string): 'ascending' | 'descending' | 'none' | null {
    const sort = this.sort();
    const column = this.columns().find((c) => c.key === key);
    if (!column?.sortable) {
      return null;
    }
    return sort?.key === key ? sort.direction : 'none';
  }

  protected sortIndicator(key: string): string {
    const sort = this.sort();
    return sort?.key === key ? (sort.direction === 'ascending' ? ' ▲' : ' ▼') : '';
  }

  protected toggleSort(key: string): void {
    const current = this.sort();
    this.sort.set({ key, direction: current?.key === key && current.direction === 'ascending' ? 'descending' : 'ascending' });
  }
}
