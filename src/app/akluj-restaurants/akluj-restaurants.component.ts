import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormArray, UntypedFormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RestaurantService } from '../services/restaurant.service';
import { TokenStorageService } from '../services/token-storage.service';
import { CommonModule } from '@angular/common';

interface MenuItem { id?: number; name: string; category?: string; price?: number; imageUrl?: string; }
interface Review { id?: number; author?: string; rating?: number; comment?: string; createdAt?: string; }
interface Restaurant { id?: number; name?: string; location?: string; type?: string; description?: string; images?: string[]; menu?: MenuItem[]; reviews?: Review[]; }

@Component({
  selector: 'app-akluj-restaurant',
  standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './akluj-restaurants.component.html',
  styleUrls: ['./akluj-restaurants.component.css']
})
export class AklujRestaurantsComponent implements OnInit {
  // Data
  restaurants: Restaurant[] = [];
  filter: 'all' | 'veg' | 'nonveg' = 'all';
  backendUrl = 'http://localhost:8080';

  // UI / forms
  loading = false;
  addFormVisible = false;
  form!: UntypedFormGroup;
  isEditing = false;
  editId: number | null = null;

  // uploads
  uploadedImageUrls: string[] = [];
  menuImageUploads: { [key: number]: string } = {};

  // Booking modal
  bookingModalOpen = false;
  bookingFor: Restaurant | null = null;

  // Add Review modal
  reviewModalOpen = false;
  reviewFor: Restaurant | null = null;

  // View Reviews modal
  reviewsModalOpen = false;
  reviewsFor: Restaurant | null = null;

  constructor(
    private fb: UntypedFormBuilder,
    private svc: RestaurantService,
    public tokenService: TokenStorageService
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.fetch();
  }

  // -------------------------
  // Form init / menu helpers
  // -------------------------
  initForm() {
    this.form = this.fb.group({
      name: ['', Validators.required],
      location: [''],
      type: ['both'],
      description: [''],
      images: [[]],
      menu: this.fb.array([])
    });
  }

  get menu(): UntypedFormArray {
    return this.form.get('menu') as UntypedFormArray;
  }

  addMenuItem(item?: MenuItem) {
    this.menu.push(this.fb.group({
      id: [item?.id || null],
      name: [item?.name || '', Validators.required],
      category: [item?.category || 'main'],
      price: [item?.price || 0],
      imageUrl: [item?.imageUrl || '']
    }));
  }

  removeMenuItem(i: number) {
    this.menu.removeAt(i);
    delete this.menuImageUploads[i];
  }

  // -------------------------
  // Fetch / filter
  // -------------------------
  fetch() {
    this.loading = true;
    const t = this.filter === 'all' ? undefined : this.filter;

    this.svc.getAll(t).subscribe({
      next: (data: Restaurant[]) => {
        // normalize 'both' to readable text if you prefer
        data.forEach(item => {
          if (item.type === 'both') item.type = 'Veg and Nonveg';
          // ensure arrays exist
          item.images = item.images || [];
          item.menu = item.menu || [];
          item.reviews = item.reviews || [];
        });
        this.restaurants = data || [];
        this.loading = false;
        this.addFormVisible = this.restaurants.length === 0;
      },
      error: err => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  setFilter(f: 'all' | 'veg' | 'nonveg') {
    this.filter = f;
    this.fetch();
  }

  // -------------------------
  // Add / Edit restaurant
  // -------------------------
  startAdd() {
    this.addFormVisible = true;
    this.form.reset();
    this.form.patchValue({ type: 'both', images: [] });

    while (this.menu.length) this.menu.removeAt(0);
    this.addMenuItem();

    this.uploadedImageUrls = [];
    this.menuImageUploads = {};
    this.isEditing = false;
    this.editId = null;
  }

  startEdit(r: Restaurant) {
    this.isEditing = true;
    this.editId = r.id || null;

    this.form.patchValue({
      name: r.name,
      location: r.location,
      type: r.type || 'both',
      description: r.description,
      images: r.images || []
    });

    while (this.menu.length) this.menu.removeAt(0);
    (r.menu || []).forEach(m => this.addMenuItem(m));
    this.uploadedImageUrls = [...(r.images || [])];
    this.addFormVisible = true;
  }

  handleImageFile(file: File) {
    const fd = new FormData();
    fd.append('file', file);

    this.svc.uploadFile(fd).subscribe({
      next: (res: any) => {
        // expecting res.url from backend
        this.uploadedImageUrls.push(res.url);
        this.form.patchValue({ images: this.uploadedImageUrls });
      },
      error: e => console.error('upload failed', e)
    });
  }

  onMainImageSelected(e: any) {
    const f = e.target.files?.[0];
    if (f) this.handleImageFile(f);
    e.target.value = '';
  }

  onMenuItemImageSelected(e: any, idx: number) {
    const f = e.target.files?.[0];
    if (!f) return;

    const fd = new FormData();
    fd.append('file', f);

    this.svc.uploadFile(fd).subscribe({
      next: (res: any) => {
        this.menu.at(idx).patchValue({ imageUrl: res.url });
        this.menuImageUploads[idx] = res.url;
      },
      error: err => console.error(err)
    });

    e.target.value = '';
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: any = { ...this.form.value };
    payload.images = this.uploadedImageUrls;
    payload.menu = (payload.menu || []).map((m: any, idx: number) => ({
      id: m.id || null,
      name: m.name,
      category: m.category,
      price: m.price,
      imageUrl: m.imageUrl || this.menuImageUploads[idx] || ''
    }));

    if (this.isEditing && this.editId) {
      this.svc.update(this.editId, payload).subscribe({
        next: () => {
          this.fetch();
          this.startAdd();
          this.isEditing = false;
        },
        error: e => console.error(e)
      });
    } else {
      this.svc.add(payload).subscribe({
        next: () => {
          this.fetch();
          this.startAdd();
        },
        error: e => console.error(e)
      });
    }
  }

  delete(r: Restaurant) {
    if (!r.id) return;
    if (!confirm(`Delete ${r.name}?`)) return;
    this.svc.delete(r.id).subscribe(() => this.fetch(), e => console.error(e));
  }

  // -------------------------
  // Booking modal
  // -------------------------
  openBooking(r: Restaurant) {
    this.bookingFor = r;
    this.bookingModalOpen = true;
  }

  closeBooking() {
    this.bookingModalOpen = false;
    this.bookingFor = null;
  }

  submitBooking(form: any) {
    const payload = {
      restaurantId: this.bookingFor?.id,
      name: form.name,
      phone: form.phone,
      guests: form.guests,
      datetime: form.datetime,
      notes: form.notes
    };

    this.svc.bookReservation(payload).subscribe({
      next: () => {
        alert('Booked!');
        this.closeBooking();
      },
      error: e => console.error(e)
    });
  }

  // -------------------------
  // Add Review modal
  // -------------------------
  openReview(r: Restaurant) {
    this.reviewFor = r;
    this.reviewModalOpen = true;
  }

  closeReview() {
    this.reviewModalOpen = false;
    this.reviewFor = null;
  }

  submitReview(form: any) {
    if (!this.reviewFor?.id) {
      // If no restaurant id available, fallback behavior: just close
      console.warn('No restaurant selected for review');
      this.closeReview();
      return;
    }

    const payload = {
      restaurantId: this.reviewFor?.id,
      author: form.name,
      rating: form.rating,
      comment: form.comment
    };

    // NOTE: expecting service signature addReview(restaurantId, payload)
    // If your service uses addReview(payload) adjust this call accordingly.
    this.svc.addReview(payload).subscribe((res) => {
      // Update UI
      this.reviewFor?.reviews?.push(res);
      alert("Thanks!");
      this.closeReview();
    });
    //   },
    //   error: e => {
    //     console.error(e);
    //   }
    // });
  }

  // -------------------------
  // View All Reviews modal
  // -------------------------
  showReviews(r: Restaurant) {
    this.reviewsFor = r;
    this.reviewsModalOpen = true;
  }

  closeReviewsList() {
    this.reviewsModalOpen = false;
    this.reviewsFor = null;
  }

  // -------------------------
  // Helper: average rating
  // -------------------------
  avgRating(r: Restaurant) {
    if (!r.reviews || r.reviews.length === 0) return 0;
    const total = r.reviews.reduce((acc, rv) => acc + (rv.rating || 0), 0);
    return +(total / r.reviews.length).toFixed(1);
  }

  cancelAddForm() {
    this.addFormVisible = false;
  }
}
