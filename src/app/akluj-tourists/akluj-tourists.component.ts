import { Component, OnInit } from '@angular/core';
import { TouristService } from '../services/tourist.service';
import { FormsModule, ReactiveFormsModule, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { TokenStorageService } from '../services/token-storage.service';
import { CommonModule } from '@angular/common';

interface TouristPlace {
  id?: number;
  name: string;
  location?: string;
  description?: string;
  photos?: string[];
  videos?: string[];
  createdAt?: string;
}

interface ModalMedia {
  type: 'image' | 'video';
  src: SafeUrl;
}

@Component({
  selector: 'app-akluj-tourists',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './akluj-tourists.component.html',
  styleUrls: ['./akluj-tourists.component.css']
})
export class AklujTouristsComponent implements OnInit {

  backendUrl = 'http://localhost:8080';
  places: TouristPlace[] = [];
  placeForm!: UntypedFormGroup;
  showForm = false;
  editIndex: number | null = null;
  previewImages: string[] = [];
  previewVideos: string[] = [];
  uploadedPhotoUrls: string[] = [];
  uploadedVideoUrls: string[] = [];
  loading = false;

  // Modal
  mediaModalOpen = false;
  modalMediaList: ModalMedia[] = [];
  currentMediaIndex = 0;
  modalMediaOpen = false;
  currentMediaList: { type: 'image' | 'video'; src: string }[] = [];

  constructor(
    private fb: UntypedFormBuilder,
    private touristService: TouristService,
    private sanitizer: DomSanitizer,
    public tokenService: TokenStorageService
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.fetchPlaces();
  }

  initForm() {
    this.placeForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(120)]],
      location: [''],
      description: ['', Validators.maxLength(5000)],
      photos: [[]],
      videos: [[]]
    });
  }

  fetchPlaces() {
    this.loading = true;
    this.touristService.getAll<TouristPlace>('tourists').subscribe({
      next: (data: any) => {
        this.places = data || [];
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Failed to fetch places', err);
        this.loading = false;
      }
    });
  }

  openAdd() {
    this.showForm = true;
    this.editIndex = null;
    this.placeForm.reset();
    this.placeForm.patchValue({ photos: [], videos: [] });
    this.previewImages = [];
    this.previewVideos = [];
    this.uploadedPhotoUrls = [];
    this.uploadedVideoUrls = [];
  }

  onFileSelected(event: any, type: 'photo' | 'video') {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    this.touristService.uploadFile(formData).subscribe({
      next: (res: any) => {
        if (type === 'photo') {
          this.previewImages.push(res.url);
          this.uploadedPhotoUrls.push(res.url);
        } else {
          this.previewVideos.push(res.url);
          this.uploadedVideoUrls.push(res.url);
        }
      },
      error: (err) => console.error('Upload failed:', err)
    });
    event.target.value = '';
  }

  removePreviewImage(i: number) {
    this.previewImages.splice(i, 1);
    this.uploadedPhotoUrls.splice(i, 1);
  }

  removePreviewVideo(i: number) {
    this.previewVideos.splice(i, 1);
    this.uploadedVideoUrls.splice(i, 1);
  }

  openEdit(i: number) {
    const place = this.places[i];
    this.editIndex = i;
    this.showForm = true;
    this.placeForm.patchValue({
      name: place.name,
      location: place.location,
      description: place.description,
      photos: place.photos || [],
      videos: place.videos || []
    });
    this.previewImages = [...(place.photos || [])];
    this.previewVideos = [...(place.videos || [])];
    this.uploadedPhotoUrls = [...(place.photos || [])];
    this.uploadedVideoUrls = [...(place.videos || [])];
  }

  savePlace() {
    if (this.placeForm.invalid) {
      this.placeForm.markAllAsTouched();
      return;
    }

    const payload: TouristPlace = {
      ...this.placeForm.value,
      photos: [...this.previewImages],
      videos: [...this.previewVideos]
    };

    if (this.editIndex !== null && this.places[this.editIndex].id != null) {
      const id = this.places[this.editIndex].id!;
      this.touristService.updateItem<TouristPlace>('tourists', id, payload).subscribe({
        next: (updated: any) => {
          this.places = this.places.map(p => p.id === id ? updated : p);
          this.afterSaveReset();
          alert('Place updated successfully!');
        },
        error: (err: any) => console.error('Failed updating', err)
      });
    } else {
      this.touristService.addItem<TouristPlace>('tourists', payload).subscribe({
        next: (created: any) => {
          this.places = [created, ...this.places];
          this.afterSaveReset();
          alert('Place added successfully!');
        },
        error: (err: any) => console.error('Failed creating', err)
      });
    }
  }

  afterSaveReset() {
    this.showForm = false;
    this.editIndex = null;
    this.placeForm.reset();
    this.previewImages = [];
    this.previewVideos = [];
    this.uploadedPhotoUrls = [];
    this.uploadedVideoUrls = [];
  }

  confirmDelete(i: number) {
    const place = this.places[i];
    if (!confirm(`Delete "${place.name}" ?`)) return;

    if (place.id) {
      this.touristService.deleteItem('tourists', place.id).subscribe({
        next: () => {
          this.places = this.places.filter(p => p.id !== place.id);
        },
        error: (err: any) => console.error('Delete failed', err)
      });
    } else {
      this.places = this.places.filter((_, idx) => idx !== i);
    }
  }

  /** MEDIA MODAL FUNCTIONS **/
  openMediaModal(type: 'image' | 'video', startIndex: number, list: string[]) {
  //    this.modalMedia = [
  //   ...(place.photos?.map(url => ({ type: 'image', src: url })) || []),
  //   ...(place.videos?.map(url => ({ type: 'video', src: url })) || [])
  // ];
    if (!list || list.length === 0) return;

    this.currentMediaList = list.map(src => ({ type, src }));
    this.currentMediaIndex = startIndex;
    this.modalMediaOpen = true;
  }

  closeMediaModal() {
    this.modalMediaOpen = false;
    this.currentMediaList = [];
    this.currentMediaIndex = 0;
  }
  prevMedia() {
    if (this.currentMediaIndex > 0) {
      this.currentMediaIndex--;
    }
  }

  nextMedia() {
    if (this.currentMediaIndex < this.currentMediaList.length - 1) {
      this.currentMediaIndex++;
    }
  }

  get modalMedia() {
    return this.currentMediaList[this.currentMediaIndex];
  }

  get currentMedia(): ModalMedia | null {
    return this.modalMediaList[this.currentMediaIndex] || null;
  }
}
