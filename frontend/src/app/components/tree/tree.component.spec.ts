import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TreeComponent } from './tree.component';

describe('TreeComponent', () => {
  let component: TreeComponent;
  let fixture: ComponentFixture<TreeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TreeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TreeComponent);
    component = fixture.componentInstance;
    component.tree = { name: 'Root', nodes: [] };
    fixture.detectChanges();
  });

  it('toggles the tree when the root button is clicked', () => {
    expect(component.isOpen).toBeFalse();
    fixture.nativeElement.querySelector('button').click();
    expect(component.isOpen).toBeTrue();
  });
});
