import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShowCard } from './show-card';

describe('ShowCard', () => {
  let component: ShowCard;
  let fixture: ComponentFixture<ShowCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter([])],
      imports: [ShowCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowCard);
    fixture.componentRef.setInput('show', {
      id: 1, name: 'Example', image: null, language: null, genres: [], rating: null,
      runtime: null, status: null, premiered: null, officialSite: null, summary: null,
    });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
