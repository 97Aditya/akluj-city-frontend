import { Component, OnInit } from '@angular/core';
import { DataService } from '../services/data.service';
import { FormsModule, ReactiveFormsModule, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { TokenStorageService } from '../services/token-storage.service';
import { CommonModule } from '@angular/common';

interface Education {
  id?: number;
  name: string;
  description: string;
  type: string;
  photo?: any;
  website?:string;
}

@Component({
  selector: 'app-akluj-education',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './akluj-education.component.html',
  styleUrls: ['./akluj-education.component.css']
})
export class AklujEducationComponent implements OnInit {

  educationList: Education[] = [];
  educationForm!: UntypedFormGroup;
  addNew: boolean = false;
  editIndex: number | null = null;
  selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;

  constructor(private fb: UntypedFormBuilder, private dataService: DataService, public tokenService: TokenStorageService) { }

  ngOnInit(): void {
    this.initialiseForm();
    this.fetchEducation();
  }

  initialiseForm() {
    this.educationForm = this.fb.group({
      name: ['', Validators.required],
      type: [''],
      description: ['', [Validators.minLength(10), Validators.maxLength(500)]],
      photo: [''],
      website: ['']
    });
  }

  addEducation() {
    this.addNew = true;
    this.editIndex = null;
    this.educationForm.reset();
    this.previewUrl = null;
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];

      const reader = new FileReader();
      reader.onload = () => this.previewUrl = reader.result;
      reader.readAsDataURL(this.selectedFile);

      this.educationForm.patchValue({ photo: this.previewUrl });
    }
  }

  onSave() {
    if (this.educationForm.valid) {
      const educationData: Education = { ...this.educationForm.value };

      if (this.editIndex !== null) {
        // Update existing
        const eduToUpdate = this.educationList[this.editIndex];
        Object.assign(eduToUpdate, educationData);

        // Update backend
        if (eduToUpdate.id) {
          this.dataService.updateItem<Education>('education', eduToUpdate.id, educationData)
            .subscribe(updated =>{
              console.log('Updated:', updated)
            });
        }

        alert('Education updated successfully!');
      } else {
        // Add new
        this.createEducation(educationData);
      }

      this.educationForm.reset();
      this.addNew = false;
      this.previewUrl = null;
      this.editIndex = null;
    }
  }

  fetchEducation() {
    this.dataService.getAll<Education>('education').subscribe(data => {
      this.educationList = data;
    });
  }

  createEducation(newEducation: Education) {
    this.dataService.addItem<Education>('education', newEducation)
      .subscribe({
        next:added => {
        this.educationList.push(added); // instantly update UI
        console.log('Created:', added);
        alert('Education added successfully!');
      },
      error:(err) =>{
      alert('Something went wrong');
      console.error(err);
      }
    });
  }

  editEducation(index: number) {
    this.editIndex = index;
    this.addNew = true;
    const edu = this.educationList[index];
    this.educationForm.patchValue({
      name: edu.name,
      type: edu.type,
      description: edu.description,
      photo: edu.photo,
      website:edu.website
    });
    this.previewUrl = edu.photo || null;
  }

  deleteEducation(index: number) {
    const edu = this.educationList[index];
    if (confirm('Are you sure you want to delete this education?')) {
      if (edu.id) {
        this.dataService.deleteItem<Education>('education', edu.id)
          .subscribe((response) => {
            this.educationList.splice(index, 1);
            this.fetchEducation();
            alert('Education deleted successfully!');
            
          });
      } else {
       // this.educationList = this.educationList.filter((_, i) => i !== index);
        this.educationList.splice(index, 1);
      }
      // Reset form if editing deleted item
      if (this.editIndex === index) {
        this.educationForm.reset();
        this.addNew = false;
        this.editIndex = null;
        this.previewUrl = null;
      }
    }
  }

  resetForm(){
    this.educationForm.reset();
    this.addNew = false;
  }

  openWebsite(url:string | undefined) {
  if (url) {
    window.open(url, '_blank');
  }
}

}
