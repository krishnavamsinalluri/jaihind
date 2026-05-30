import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  form: FormGroup;
  loading = false;
  status: { type: 'success' | 'error'; msg: string } | null = null;

  contactInfo = [
    { icon: 'fas fa-map-marker-alt', label: 'Address', value: 'Jaihind Enclave, Madhapur, Hyderabad – 500081' },
    { icon: 'fas fa-phone', label: 'Phone', value: '+91 99999 99999', href: 'tel:+919999999999' },
    { icon: 'fas fa-envelope', label: 'Email', value: 'info@jaihindenclave.com', href: 'mailto:info@jaihindenclave.com' },
    { icon: 'fas fa-clock', label: 'Hours', value: 'Mon–Sat: 9:00 AM – 7:00 PM' },
  ];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      from_name:  ['', [Validators.required, Validators.minLength(2)]],
      from_email: ['', [Validators.required, Validators.email]],
      phone:      ['', [Validators.pattern(/^[0-9]{10}$/)]],
      area:       ['', [Validators.required]],
      desks:      ['', [Validators.required, Validators.min(1)]],
      message:    ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  get f() { return this.form.controls; }

  async onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    this.status = null;
    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name:  this.f['from_name'].value,
        from_email: this.f['from_email'].value,
        phone:      this.f['phone'].value,
        area:       this.f['area'].value,
        desks:      this.f['desks'].value,
        message:    this.f['message'].value,
      }, EMAILJS_PUBLIC_KEY);
      this.status = { type: 'success', msg: '✅ Message sent! We\'ll get back to you within 24 hours.' };
      this.form.reset();
    } catch {
      this.status = { type: 'error', msg: '❌ Failed to send. Please try again or call us directly.' };
    } finally {
      this.loading = false;
    }
  }
}
