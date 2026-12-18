import { TestBed } from '@angular/core/testing';
import { ProductsComponent } from './products';

describe('ProductsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsComponent]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ProductsComponent);
    const component = fixture.componentInstance;

    expect(component).toBeTruthy();
  });
});