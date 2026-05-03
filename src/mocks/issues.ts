export type Issue = {
  id?: string
  title: string
  category: 'Garbage' | 'Flooding' | 'Roads' | 'Streetlights' | 'Other'
  description: string
  barangay: string
  reporter: string
  email?: string   // ✅ ADD THIS
  status: 'Pending' | 'Fixed'
  date?: string
  photo?: string
  image?: string
  latitude?: number
  longitude?: number

   user_id?: string;
}
export const categoryColors: Record<string, string> = {
  Garbage: 'bg-yellow-100 text-yellow-700',
  Flooding: 'bg-blue-100 text-blue-700',
  Roads: 'bg-orange-100 text-orange-700',
  Streetlights: 'bg-purple-100 text-purple-700',
  Other: 'bg-gray-100 text-gray-700',
};

export const categoryIcons: Record<string, string> = {
  Garbage: 'ri-delete-bin-line',
  Flooding: 'ri-water-flash-line',
  Roads: 'ri-road-map-line',
  Streetlights: 'ri-lightbulb-line',
  Other: 'ri-question-line',
};

export const mockIssues: Issue[] = [
  {
    id: '1',
    title: 'Overflowing garbage bins near market',
    category: 'Garbage',
    status: 'Pending',
    barangay: 'Loboc',
    reporter: 'Tj AN Lim',
    date: '2026-04-01',
    description:
      'The garbage bins near the public market have been overflowing for 3 days. Foul smell is affecting nearby residents and vendors.',
  },
  {
    id: '2',
    title: 'Flooded road after heavy rain',
    category: 'Flooding',
    status: 'Pending',
    barangay: 'Dao',
    reporter: 'Jamal anlim',
    date: '2026-04-02',
    description:
      'The main road in Dao floods every time it rains heavily. Water level reaches knee-high making it impassable for small vehicles.',
  },
  {
    id: '3',
    title: 'Large pothole on national highway',
    category: 'Roads',
    status: 'Pending',
    barangay: 'Tagbilaran Proper',
    reporter: 'Jun Mondonedo',
    date: '2026-03-28',
    description:
      'A large pothole has formed on the national highway near the bus terminal. Several motorcycles have already been damaged.',
  },
  {
    id: '4',
    title: 'Broken streetlight on main road',
    category: 'Streetlights',
    status: 'Pending',
    barangay: 'Bool',
    reporter: 'sir fudalan',
    date: '2026-04-03',
    description:
      'Three consecutive streetlights are broken along the main road in Bool. The area is very dark at night causing safety concerns.',
  },
  {
    id: '5',
    title: 'Illegal dumping near creek',
    category: 'Garbage',
    status: 'Pending',
    barangay: 'Manga',
    reporter: 'Monggi',
    date: '2026-03-25',
    description:
      'Residents have been illegally dumping trash near the creek which is causing water pollution and health hazards.',
  },
];