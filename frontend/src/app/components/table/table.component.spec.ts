import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableComponent } from './table.component';

describe('TableComponent', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;
    component.tableDefinition = { headers: [], body: [], paginator: { page: 1, pageSize: 10, totalItems: 0, pageSizeOptions: [10] }, actions: false };
    fixture.detectChanges();
  });

  it('adds an actions header only when actions are configured', () => {
    expect(component.headers).toEqual([]);
    component.tableDefinition.actions = { label: 'Actions', view: false, update: false, delete: false };
    expect(component.headers.map(header => header.label)).toEqual(['Actions']);
  });
});
