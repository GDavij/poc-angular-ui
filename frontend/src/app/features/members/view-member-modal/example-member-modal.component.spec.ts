import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExampleMemberModalComponent } from './example-member-modal.component';

describe('ExampleMemberModalComponent', () => {
  let component: ExampleMemberModalComponent;
  let fixture: ComponentFixture<ExampleMemberModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([]), { provide: DialogRef, useValue: { close: () => {} } }, { provide: DIALOG_DATA, useValue: { id: 1, name: 'Example', email: 'example@example.test', phone: '00000000000', borrowRecords: [] } }],
      imports: [ExampleMemberModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExampleMemberModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
