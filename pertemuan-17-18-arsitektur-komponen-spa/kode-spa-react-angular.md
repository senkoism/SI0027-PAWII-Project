# Kode: Arsitektur Komponen SPA (React & Angular)

Sumber: Pertemuan 17-18 - Pengembangan Aplikasi Web II

---

## React

### Slide 14 - Membuat Project React dengan Vite

```bash
npm create vite@latest mahasiswa-app -- --template react
cd mahasiswa-app
npm install
npm run dev
```

### Slide 15 - Functional Component dengan Props

`src/components/MahasiswaCard.jsx`

```jsx
function MahasiswaCard({ nama, nim }) {
  return (
    <div className="card">
      <h3>{nama}</h3>
      <p>NIM: {nim}</p>
    </div>
  );
}

export default MahasiswaCard;
```

### Slide 16 - State dengan useState() & Merender Daftar

`src/components/MahasiswaList.jsx`

```jsx
import { useState } from 'react';
import MahasiswaCard from './MahasiswaCard';

function MahasiswaList() {
  const [mahasiswa] = useState([
    { id: 1, nama: 'Andi', nim: '2024001' },
    { id: 2, nama: 'Budi', nim: '2024002' },
  ]);

  return mahasiswa.map((m) => (
    <MahasiswaCard key={m.id} nama={m.nama} nim={m.nim} />
  ));
}

export default MahasiswaList;
```

---

## Angular

### Slide 17 - Membuat Project Angular Standalone

```bash
npm install -g @angular/cli
ng new mahasiswa-app --standalone
cd mahasiswa-app
ng serve
```

### Slide 18 - Standalone Component dengan @Input()

`mahasiswa-card.component.ts`

```typescript
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-mahasiswa-card',
  standalone: true,
  template: `
    <div class="card">
      <h3>{{ nama }}</h3>
      <p>NIM: {{ nim }}</p>
    </div>
  `,
})
export class MahasiswaCardComponent {
  @Input() nama!: string;
  @Input() nim!: string;
}
```

### Slide 19 - Property Binding & *ngFor Merender Daftar

`mahasiswa-list.component.ts`

```typescript
@Component({
  selector: 'app-mahasiswa-list',
  standalone: true,
  imports: [CommonModule, MahasiswaCardComponent],
  template: `
    <app-mahasiswa-card *ngFor="let m of mahasiswa"
      [nama]="m.nama" [nim]="m.nim"></app-mahasiswa-card>
  `,
})
export class MahasiswaListComponent {
  mahasiswa = [
    { id: 1, nama: 'Andi', nim: '2024001' },
    { id: 2, nama: 'Budi', nim: '2024002' },
  ];
}
```

---

## Snippet Lifecycle (Slide 12)

| Momen | React (Hooks) | Angular |
| --- | --- | --- |
| Saat komponen pertama tampil | `useEffect(() => {...}, [])` | `ngOnInit()` |
| Saat data/props berubah | `useEffect(() => {...}, [dep])` | `ngOnChanges()` |
| Saat komponen dihapus dari layar | `return () => {...}` di dalam `useEffect` | `ngOnDestroy()` |
