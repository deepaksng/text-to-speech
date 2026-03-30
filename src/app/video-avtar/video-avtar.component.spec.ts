import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoAvtarComponent } from './video-avtar.component';

describe('VideoAvtarComponent', () => {
  let component: VideoAvtarComponent;
  let fixture: ComponentFixture<VideoAvtarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoAvtarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoAvtarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
