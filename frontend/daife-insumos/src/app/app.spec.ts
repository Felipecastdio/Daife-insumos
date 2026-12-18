import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('debe crear la aplicacion principal', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const aplicacion = fixture.componentInstance;
    expect(aplicacion).toBeTruthy();
  });
});
