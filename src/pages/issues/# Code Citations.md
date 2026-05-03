# Code Citations

## License: unknown
https://github.com/muhammad-ahmad66/ip-address-tracker/blob/cbbba2706941a54ea39eff5c30cdc14bf932a2ba/app.js

```
Sure! Here's your updated map page with the CSS import and inline styles added:

````tsx
// filepath: c:\Users\juliu\Documents\anlim\src\pages\map\page.tsx
import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './page.css';
import ReportModal from '../home/components/ReportModal';
import { categoryColors, categoryIcons } from '@/mocks/issues';
import { useIssuesStore } from '@/hooks/useIssuesStore';

// Fix for Leaflet default icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export default function MapPage() {
  const { issues } = useIssuesStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  useEffect(() => {
    if (mapRef.current) return;

    const map = L.map('map-container').setView([9.6465, 123.8585], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    // Ad
```


## License: unknown
https://github.com/muhammad-ahmad66/ip-address-tracker/blob/cbbba2706941a54ea39eff5c30cdc14bf932a2ba/app.js

```
Sure! Here's your updated map page with the CSS import and inline styles added:

````tsx
// filepath: c:\Users\juliu\Documents\anlim\src\pages\map\page.tsx
import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './page.css';
import ReportModal from '../home/components/ReportModal';
import { categoryColors, categoryIcons } from '@/mocks/issues';
import { useIssuesStore } from '@/hooks/useIssuesStore';

// Fix for Leaflet default icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export default function MapPage() {
  const { issues } = useIssuesStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  useEffect(() => {
    if (mapRef.current) return;

    const map = L.map('map-container').setView([9.6465, 123.8585], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    // Ad
```


## License: unknown
https://github.com/muhammad-ahmad66/ip-address-tracker/blob/cbbba2706941a54ea39eff5c30cdc14bf932a2ba/app.js

```
Sure! Here's your updated map page with the CSS import and inline styles added:

````tsx
// filepath: c:\Users\juliu\Documents\anlim\src\pages\map\page.tsx
import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './page.css';
import ReportModal from '../home/components/ReportModal';
import { categoryColors, categoryIcons } from '@/mocks/issues';
import { useIssuesStore } from '@/hooks/useIssuesStore';

// Fix for Leaflet default icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export default function MapPage() {
  const { issues } = useIssuesStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  useEffect(() => {
    if (mapRef.current) return;

    const map = L.map('map-container').setView([9.6465, 123.8585], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    // Ad
```


## License: unknown
https://github.com/muhammad-ahmad66/ip-address-tracker/blob/cbbba2706941a54ea39eff5c30cdc14bf932a2ba/app.js

```
Sure! Here's your updated map page with the CSS import and inline styles added:

````tsx
// filepath: c:\Users\juliu\Documents\anlim\src\pages\map\page.tsx
import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './page.css';
import ReportModal from '../home/components/ReportModal';
import { categoryColors, categoryIcons } from '@/mocks/issues';
import { useIssuesStore } from '@/hooks/useIssuesStore';

// Fix for Leaflet default icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export default function MapPage() {
  const { issues } = useIssuesStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  useEffect(() => {
    if (mapRef.current) return;

    const map = L.map('map-container').setView([9.6465, 123.8585], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    // Ad
```


## License: unknown
https://github.com/muhammad-ahmad66/ip-address-tracker/blob/cbbba2706941a54ea39eff5c30cdc14bf932a2ba/app.js

```
Sure! Here's your updated map page with the CSS import and inline styles added:

````tsx
// filepath: c:\Users\juliu\Documents\anlim\src\pages\map\page.tsx
import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './page.css';
import ReportModal from '../home/components/ReportModal';
import { categoryColors, categoryIcons } from '@/mocks/issues';
import { useIssuesStore } from '@/hooks/useIssuesStore';

// Fix for Leaflet default icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export default function MapPage() {
  const { issues } = useIssuesStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  useEffect(() => {
    if (mapRef.current) return;

    const map = L.map('map-container').setView([9.6465, 123.8585], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    // Ad
```


## License: unknown
https://github.com/muhammad-ahmad66/ip-address-tracker/blob/cbbba2706941a54ea39eff5c30cdc14bf932a2ba/app.js

```
Sure! Here's your updated map page with the CSS import and inline styles added:

````tsx
// filepath: c:\Users\juliu\Documents\anlim\src\pages\map\page.tsx
import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './page.css';
import ReportModal from '../home/components/ReportModal';
import { categoryColors, categoryIcons } from '@/mocks/issues';
import { useIssuesStore } from '@/hooks/useIssuesStore';

// Fix for Leaflet default icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export default function MapPage() {
  const { issues } = useIssuesStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  useEffect(() => {
    if (mapRef.current) return;

    const map = L.map('map-container').setView([9.6465, 123.8585], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    // Ad
```


## License: unknown
https://github.com/muhammad-ahmad66/ip-address-tracker/blob/cbbba2706941a54ea39eff5c30cdc14bf932a2ba/app.js

```
Sure! Here's your updated map page with the CSS import and inline styles added:

````tsx
// filepath: c:\Users\juliu\Documents\anlim\src\pages\map\page.tsx
import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './page.css';
import ReportModal from '../home/components/ReportModal';
import { categoryColors, categoryIcons } from '@/mocks/issues';
import { useIssuesStore } from '@/hooks/useIssuesStore';

// Fix for Leaflet default icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export default function MapPage() {
  const { issues } = useIssuesStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  useEffect(() => {
    if (mapRef.current) return;

    const map = L.map('map-container').setView([9.6465, 123.8585], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    // Ad
```

