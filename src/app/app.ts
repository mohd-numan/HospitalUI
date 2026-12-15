
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { Branch, BranchService, Hospital } from './services/branch';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  openAddForm(): void {
  this.newBranch = {
    branchName: '',
    branchDescription: '',
    address: '',
    hospitalId: this.hospitals.length > 0
      ? this.hospitals[0].hospitalId
      : 1
  };

  this.isEditing = false;
  this.editingBranchId = null;
  this.showForm = true;
}
  private branchService = inject(BranchService);
  private cdr = inject(ChangeDetectorRef);

  branches: Branch[] = [];
  hospitals: Hospital[] = [];

  isEditing = false;
  editingBranchId: number | null = null;
  showForm = false;

  newBranch = {
    branchName: '',
    branchDescription: '',
    address: '',
    hospitalId: 1
  };

  loading = true;
  error = '';

  ngOnInit(): void {
    this.loadBranches();

    this.branchService.getHospitals().subscribe({
      next: (data) => {
        this.hospitals = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Hospital API error:', err);
      }
    });
  }

  loadBranches(): void {
    this.loading = true;

    this.branchService.getBranches().subscribe({
      next: (data) => {
        this.branches = data;
        this.loading = false;
        this.error = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Branch API error:', err);
        this.error = 'Branches load nahi huay. API connection check karein.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  saveBranch(): void {
    if (this.isEditing && this.editingBranchId !== null) {
      this.branchService
        .updateBranch(this.editingBranchId, this.newBranch)
        .subscribe({
          next: () => {
            alert('Branch successfully updated!');
            this.resetForm();
            this.loadBranches();
          },
          error: (err) => {
            console.error('Update branch error:', err);
            alert('Branch update nahi hui. Console check karein.');
          }
        });
    } else {
      this.branchService.addBranch(this.newBranch).subscribe({
        next: () => {
          alert('Branch successfully saved!');
          this.resetForm();
          this.loadBranches();
        },
        error: (err) => {
          console.error('Save branch error:', err);
          alert('Branch save nahi hui. Console check karein.');
        }
      });
    }
  }

  resetForm(): void {
    this.newBranch = {
      branchName: '',
      branchDescription: '',
      address: '',
      hospitalId: 1
    };

    this.isEditing = false;
    this.editingBranchId = null;
    this.showForm = false;
  }

  editBranch(branch: Branch): void {
    this.isEditing = true;
    this.editingBranchId = branch.branchId;

    this.newBranch = {
      branchName: branch.branchName,
      branchDescription: branch.branchDescription,
      address: branch.address,
      hospitalId: branch.hospitalId
    };

    this.showForm = true;
  }

  deleteBranch(branch: Branch): void {
    const confirmed = confirm(
      'Kya aap "' + branch.branchName + '" ko delete karna chahte hain?'
    );

    if (!confirmed) {
      return;
    }

    this.branchService.deleteBranch(branch.branchId).subscribe({
      next: () => {
        alert('Branch successfully deleted!');
        this.loadBranches();
      },
      error: (err) => {
        console.error('Delete branch error:', err);
        alert('Branch delete nahi hui. Console check karein.');
      }
    });
  }
}

